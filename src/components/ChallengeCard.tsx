import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, Calendar, DollarSign } from 'lucide-react';

interface Challenge {
  id: string;
  slug: string;
  title: string;
  status: string;
  startAt?: Date | null;
  endAt?: Date | null;
  prize?: string | null;
}

interface ChallengeCardProps {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-red-100 text-red-800';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{challenge.title}</CardTitle>
            <div className="flex items-center space-x-2 mb-2">
              <Badge className={getStatusColor(challenge.status)}>
                {challenge.status}
              </Badge>
            </div>
          </div>
          <Trophy className="h-8 w-8 text-brand" />
        </div>
        <CardDescription>
          Participate in this research challenge to advance AI in healthcare
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-6">
          {challenge.startAt && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2" />
              <span>Starts: {formatDate(challenge.startAt)}</span>
            </div>
          )}
          {challenge.endAt && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2" />
              <span>Ends: {formatDate(challenge.endAt)}</span>
            </div>
          )}
          {challenge.prize && (
            <div className="flex items-center text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4 mr-2" />
              <span>Prize: {challenge.prize}</span>
            </div>
          )}
        </div>

        <div className="flex space-x-2">
          <Link href={`/challenges/${challenge.slug}`} className="flex-1">
            <Button className="w-full bg-brand hover:bg-brand-600">
              View Details
            </Button>
          </Link>
          {challenge.status.toLowerCase() === 'open' && (
            <Link href={`/challenges/${challenge.slug}/register`}>
              <Button variant="outline" className="border-brand text-brand hover:bg-brand hover:text-white">
                Register
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
