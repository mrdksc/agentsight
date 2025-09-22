import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { challengeRegistrationSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const body = await request.json();
    const validatedData = challengeRegistrationSchema.parse(body);

    // Check if challenge exists
    const { slug } = await params;
    const challenge = await prisma.challenge.findUnique({
      where: { slug }
    });

    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
    }

    // Check if already registered
    const existingRegistration = await prisma.registration.findFirst({
      where: {
        challengeId: challenge.id,
        email: validatedData.email
      }
    });

    if (existingRegistration) {
      return NextResponse.json({ error: 'Already registered for this challenge' }, { status: 400 });
    }

    // Create registration
    const registration = await prisma.registration.create({
      data: {
        challengeId: challenge.id,
        name: validatedData.name,
        email: validatedData.email,
        org: validatedData.org
      }
    });

    return NextResponse.json({ 
      message: 'Successfully registered for challenge',
      registrationId: registration.id 
    });
  } catch (error) {
    console.error('Registration error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
