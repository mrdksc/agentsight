import { PrismaClient } from '@prisma/client';
import ChallengeCard from '@/components/ChallengeCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Trophy } from 'lucide-react';

const prisma = new PrismaClient();

async function getChallenges() {
  try {
    const challenges = await prisma.challenge.findMany({
      orderBy: {
        startAt: 'desc'
      }
    });
    return challenges;
  } catch (error) {
    console.error('Error fetching challenges:', error);
    return [];
  }
}

export default async function ChallengesPage() {
  const challenges = await getChallenges();

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Challenges' }]} />
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Trophy className="h-12 w-12 text-brand mr-4" />
              <h1 className="text-4xl font-bold text-fg">Research Challenges</h1>
            </div>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Participate in cutting-edge research challenges and hackathons to advance
              the field of AI in healthcare. Win prizes and contribute to medical innovation.
            </p>
          </div>

          {challenges.length === 0 ? (
            <div className="text-center py-12">
              <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-fg mb-2">No Challenges Available</h3>
              <p className="text-muted-foreground">
                Check back soon for new research challenges and hackathons.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} />
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-fg mb-4">Interested in Hosting a Challenge?</h2>
            <p className="text-muted-foreground mb-6">
              We work with research institutions and organizations to create meaningful challenges
              that advance the field of AI in healthcare.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand hover:bg-brand-600"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
