import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import SecondaryNav from '@/components/SecondaryNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle, XCircle, Clock } from 'lucide-react';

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

interface RulesPageProps {
  params: {
    slug: string;
  };
}

export default async function RulesPage({ params }: RulesPageProps) {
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

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { label: 'Challenges', href: '/challenges' },
          { label: challenge.title, href: `/challenges/${params.slug}` },
          { label: 'Rules' }
        ]} />

        <SecondaryNav challengeSlug={params.slug} items={navItems} />

        <div className="max-w-4xl mx-auto py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-fg mb-4">Challenge Rules</h1>
            <p className="text-muted-foreground">
              Please read and understand all rules before participating in the {challenge.title} challenge.
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                  Eligibility Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Open to individuals and teams worldwide</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Must be 18 years or older to participate</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Team size limited to maximum 5 members</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-brand rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Must register before the submission deadline</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <XCircle className="h-5 w-5 mr-2 text-red-500" />
                  Prohibited Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Using external datasets not provided by the challenge</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Sharing or redistributing challenge datasets</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Collaborating with other teams during the challenge</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Attempting to reverse engineer or hack the evaluation system</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Submitting multiple entries from the same individual or team</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-500" />
                  Timeline and Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">Registration Deadline</span>
                    <span className="text-sm text-muted-foreground">
                      {challenge.endAt ? new Date(challenge.endAt).toLocaleDateString() : 'TBD'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">Submission Deadline</span>
                    <span className="text-sm text-muted-foreground">
                      {challenge.endAt ? new Date(challenge.endAt).toLocaleDateString() : 'TBD'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="font-medium">Results Announcement</span>
                    <span className="text-sm text-muted-foreground">
                      {challenge.endAt ? new Date(new Date(challenge.endAt).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString() : 'TBD'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2 text-yellow-500" />
                  Submission Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Required Files</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Model code (Python preferred)</li>
                      <li>Pre-trained model weights</li>
                      <li>Requirements.txt or environment.yml</li>
                      <li>README with setup and usage instructions</li>
                      <li>Prediction results on test set</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Submission Format</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>All files must be packaged in a single ZIP file</li>
                      <li>Maximum file size: 100MB</li>
                      <li>Include team name and contact information</li>
                      <li>Follow the provided submission template</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Evaluation Criteria</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Accuracy on test dataset (70%)</li>
                      <li>Code quality and documentation (20%)</li>
                      <li>Innovation and creativity (10%)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Terms and Conditions</CardTitle>
                <CardDescription>
                  By participating in this challenge, you agree to the following terms
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Intellectual Property</h4>
                    <p className="text-sm text-muted-foreground">
                      Participants retain ownership of their submissions. However, by submitting,
                      you grant the challenge organizers a non-exclusive license to use your
                      submission for evaluation and promotional purposes.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Privacy and Data Protection</h4>
                    <p className="text-sm text-muted-foreground">
                      All personal information will be handled in accordance with our privacy policy.
                      Challenge data is provided for research purposes only and must not be used
                      for any other purpose.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Disqualification</h4>
                    <p className="text-sm text-muted-foreground">
                      Violation of any rules may result in immediate disqualification from the
                      challenge. The organizers reserve the right to disqualify any participant
                      at their discretion.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
