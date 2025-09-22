import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import SecondaryNav from '@/components/SecondaryNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, Users } from 'lucide-react';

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

interface LeaderboardPageProps {
  params: {
    slug: string;
  };
}

export default async function LeaderboardPage({ params }: LeaderboardPageProps) {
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

  // Mock leaderboard data
  const leaderboard = [
    {
      rank: 1,
      team: 'AI Pathologists',
      score: 0.945,
      accuracy: 94.5,
      f1Score: 0.923,
      submissionDate: '2025-01-15',
      members: ['Dr. Sarah Chen', 'Prof. Michael Zhang']
    },
    {
      rank: 2,
      team: 'Deep Learning Lab',
      score: 0.938,
      accuracy: 93.8,
      f1Score: 0.915,
      submissionDate: '2025-01-14',
      members: ['Alex Johnson', 'Maria Rodriguez', 'David Kim']
    },
    {
      rank: 3,
      team: 'Medical AI Research',
      score: 0.931,
      accuracy: 93.1,
      f1Score: 0.908,
      submissionDate: '2025-01-13',
      members: ['Dr. Emily Watson', 'James Wilson']
    },
    {
      rank: 4,
      team: 'Pathology Vision',
      score: 0.925,
      accuracy: 92.5,
      f1Score: 0.901,
      submissionDate: '2025-01-12',
      members: ['Dr. Robert Lee', 'Lisa Chen', 'Mark Thompson', 'Anna Davis']
    },
    {
      rank: 5,
      team: 'Cancer Detection AI',
      score: 0.918,
      accuracy: 91.8,
      f1Score: 0.895,
      submissionDate: '2025-01-11',
      members: ['Dr. Jennifer Liu', 'Tom Brown']
    }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { label: 'Challenges', href: '/challenges' },
          { label: challenge.title, href: `/challenges/${params.slug}` },
          { label: 'Leaderboard' }
        ]} />

        <SecondaryNav challengeSlug={params.slug} items={navItems} />

        <div className="max-w-6xl mx-auto py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-fg mb-4">Leaderboard</h1>
            <p className="text-muted-foreground">
              Current rankings for the {challenge.title} challenge based on test set performance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-brand mx-auto mb-2" />
                <div className="text-2xl font-bold text-fg">25</div>
                <div className="text-sm text-muted-foreground">Total Teams</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-fg">94.5%</div>
                <div className="text-sm text-muted-foreground">Best Accuracy</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 text-brand mx-auto mb-2" />
                <div className="text-2xl font-bold text-fg">18</div>
                <div className="text-sm text-muted-foreground">Submissions</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Medal className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-fg">2.3</div>
                <div className="text-sm text-muted-foreground">Avg Score</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Rankings</CardTitle>
              <CardDescription>
                Teams are ranked by their overall score on the test dataset
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((entry) => (
                  <div
                    key={entry.rank}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      entry.rank <= 3 ? 'bg-gradient-to-r from-brand-50 to-brand-100 border-brand-200' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8">
                        {getRankIcon(entry.rank)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-fg">{entry.team}</h3>
                        <p className="text-sm text-muted-foreground">
                          {entry.members.join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-lg font-bold text-fg">{entry.accuracy}%</div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-fg">{entry.f1Score}</div>
                        <div className="text-xs text-muted-foreground">F1 Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-fg">{entry.score}</div>
                        <div className="text-xs text-muted-foreground">Overall</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">
                          {new Date(entry.submissionDate).toLocaleDateString()}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          Submitted
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Evaluation Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Accuracy</h4>
                  <p className="text-sm text-muted-foreground">
                    Percentage of correctly classified samples out of total test samples.
                    This is the primary metric for ranking.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">F1 Score</h4>
                  <p className="text-sm text-muted-foreground">
                    Harmonic mean of precision and recall, providing a balanced
                    measure of model performance across all classes.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Overall Score</h4>
                  <p className="text-sm text-muted-foreground">
                    Weighted combination of accuracy (70%), F1 score (20%),
                    and code quality (10%) for final ranking.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
