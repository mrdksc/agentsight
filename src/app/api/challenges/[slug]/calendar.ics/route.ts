import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const challenge = await prisma.challenge.findUnique({
      where: { slug }
    });

    if (!challenge) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
    }

    if (!challenge.startAt || !challenge.endAt) {
      return NextResponse.json({ error: 'Challenge dates not available' }, { status: 400 });
    }

    // Generate ICS content
    const startDate = new Date(challenge.startAt);
    const endDate = new Date(challenge.endAt);
    
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//AgenSight//Challenge Calendar//EN
BEGIN:VEVENT
UID:${challenge.id}@agensight.com
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${challenge.title}
DESCRIPTION:${challenge.title} - Research Challenge\\n\\nParticipate in this cutting-edge research challenge to advance AI in healthcare.\\n\\nPrize: ${challenge.prize || 'TBD'}\\n\\nVisit: https://agensight.com/challenges/${challenge.slug}
LOCATION:Online
STATUS:CONFIRMED
TRANSP:OPAQUE
END:VEVENT
END:VCALENDAR`;

    return new NextResponse(icsContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': `attachment; filename="${challenge.slug}-challenge.ics"`
      }
    });
  } catch (error) {
    console.error('Calendar generation error:', error);
    return NextResponse.json({ error: 'Failed to generate calendar' }, { status: 500 });
  }
}
