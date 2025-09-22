import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { challengeSubmissionSchema } from '@/lib/schemas';
import { writeFile } from 'fs/promises';
import { join } from 'path';

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const formData = await request.formData();
    
    const team = formData.get('team') as string;
    const email = formData.get('email') as string;
    const githubUrl = formData.get('githubUrl') as string;
    const notes = formData.get('notes') as string;
    const file = formData.get('file') as File;

    if (!team || !email || !file) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Validate form data
    const validatedData = challengeSubmissionSchema.parse({
      team,
      email,
      githubUrl: githubUrl || undefined,
      notes: notes || undefined
    });

    // Check if challenge exists
    const { slug } = await params;
    const challenge = await prisma.challenge.findUnique({
      where: { slug }
    });

    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
    }

    // Validate file
    if (file.size > 100 * 1024 * 1024) { // 100MB limit
      return NextResponse.json({ error: 'File size must be less than 100MB' }, { status: 400 });
    }

    if (!file.name.endsWith('.zip')) {
      return NextResponse.json({ error: 'File must be a ZIP archive' }, { status: 400 });
    }

    // Save file to temporary directory
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = join('/tmp/uploads', fileName);
    
    // Create directory if it doesn't exist
    const fs = await import('fs');
    const uploadDir = '/tmp/uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    await writeFile(filePath, buffer);

    // Create submission record
    const submission = await prisma.submission.create({
      data: {
        challengeId: challenge.id,
        team: validatedData.team,
        email: validatedData.email,
        githubUrl: validatedData.githubUrl,
        notes: validatedData.notes,
        zipPath: filePath
      }
    });

    return NextResponse.json({ 
      message: 'Successfully submitted solution',
      submissionId: submission.id 
    });
  } catch (error) {
    console.error('Submission error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Submission failed' }, { status: 500 });
  }
}
