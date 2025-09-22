import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import SecondaryNav from '@/components/SecondaryNav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Calendar, DollarSign, Users, FileText, Upload } from 'lucide-react';
import Link from 'next/link';

const prisma = new PrismaClient();

async function getChallenge(slug: string) {
  try {
    const challenge = await prisma.challenge.findUnique({
      where: { slug }
    });
    return challenge;
  } catch (error) {
    console.error('Error fetching challenge:', error);
    return null;
  }
}

interface ChallengePageProps {
  params: {
    slug: string;
  };
}

export default async function ChallengePage({ params }: ChallengePageProps) {
  const challenge = await getChallenge(params.slug);

  if (!challenge) {
    notFound();
  }

  const navItems = [
    { label: 'Overview', href: `/challenges/${params.slug}` },
    { label: 'Datasets', href: `/challenges/${params.slug}/datasets` },
    { label: 'Rules', href: `/challenges/${params.slug}/rules` },
    { label: 'Leaderboard', href: `/challenges/${params.slug}/leaderboard` },
    { label: 'Register', href: `/challenges/${params.slug}/register` },
    { label: 'Submit', href: `/challenges/${params.slug}/submit` }
  ];

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { label: 'Challenges', href: '/challenges' },
          { label: challenge.title }
        ]} />

        <SecondaryNav challengeSlug={params.slug} items={navItems} />

        <div className="max-w-4xl mx-auto py-8">
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-fg mb-4">{challenge.title}</h1>
                <div className="flex items-center space-x-4 mb-4">
                  <Badge className="bg-green-100 text-green-800">
                    {challenge.status}
                  </Badge>
                  {challenge.prize && (
                    <div className="flex items-center text-brand">
                      <DollarSign className="h-5 w-5 mr-1" />
                      <span className="font-semibold">{challenge.prize}</span>
                    </div>
                  )}
                </div>
              </div>
              <Trophy className="h-16 w-16 text-brand" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {challenge.startAt && (
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-brand mr-3" />
                      <div>
                        <p className="font-medium">Start Date</p>
                        <p className="text-sm text-muted-foreground">{formatDate(challenge.startAt)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {challenge.endAt && (
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-brand mr-3" />
                      <div>
                        <p className="font-medium">End Date</p>
                        <p className="text-sm text-muted-foreground">{formatDate(challenge.endAt)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Challenge Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    This challenge focuses on advancing AI in pathology analysis through innovative approaches
                    to image classification and biomarker detection. Participants will work with real-world
                    pathology datasets to develop and test their models.
                  </p>
                  <p className="text-muted-foreground">
                    The goal is to improve the accuracy and reliability of AI-powered pathology analysis
                    tools that can assist healthcare professionals in making more informed decisions.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Objectives</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span>Develop accurate cancer detection algorithms</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span>Improve biomarker identification and classification</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span>Enhance treatment response prediction models</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span>Create robust and generalizable solutions</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href={`/challenges/${params.slug}/register`} className="block">
                    <Button className="w-full bg-brand hover:bg-brand-600">
                      <Users className="mr-2 h-4 w-4" />
                      Register for Challenge
                    </Button>
                  </Link>
                  <Link href={`/challenges/${params.slug}/datasets`} className="block">
                    <Button variant="outline" className="w-full">
                      <FileText className="mr-2 h-4 w-4" />
                      Download Datasets
                    </Button>
                  </Link>
                  <Link href={`/challenges/${params.slug}/submit`} className="block">
                    <Button variant="outline" className="w-full">
                      <Upload className="mr-2 h-4 w-4" />
                      Submit Solution
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {challenge.startAt && (
                      <div className="flex items-center text-sm">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-3" />
                        <span>Challenge starts: {formatDate(challenge.startAt)}</span>
                      </div>
                    )}
                    {challenge.endAt && (
                      <div className="flex items-center text-sm">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-3" />
                        <span>Challenge ends: {formatDate(challenge.endAt)}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
