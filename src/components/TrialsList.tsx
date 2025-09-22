'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrialSummary } from '@/types/shared';
import { ExternalLink, MapPin, Calendar } from 'lucide-react';

interface TrialsListProps {
  trials: TrialSummary[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export default function TrialsList({ trials, isLoading, onLoadMore, hasMore }: TrialsListProps) {
  if (isLoading && trials.length === 0) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (trials.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">No trials found matching your criteria.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {trials.map((trial) => (
        <Card key={trial.nctId} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg mb-2">{trial.title}</CardTitle>
                <div className="flex flex-wrap gap-2 mb-2">
                  {trial.phase && (
                    <Badge variant="outline">{trial.phase}</Badge>
                  )}
                  {trial.overallStatus && (
                    <Badge 
                      variant={trial.overallStatus.toLowerCase().includes('recruiting') ? "default" : "secondary"}
                    >
                      {trial.overallStatus}
                    </Badge>
                  )}
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="ml-4"
              >
                <a
                  href={trial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  View on CT.gov
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {trial.briefSummary && (
              <CardDescription className="mb-4">
                {trial.briefSummary.length > 200
                  ? `${trial.briefSummary.substring(0, 200)}...`
                  : trial.briefSummary}
              </CardDescription>
            )}

            {trial.conditions && trial.conditions.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Conditions:</h4>
                <div className="flex flex-wrap gap-1">
                  {trial.conditions.map((condition, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {trial.locations && trial.locations.length > 0 && (
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                <span>
                  {trial.locations.length} location{trial.locations.length !== 1 ? 's' : ''}
                  {trial.locations[0] && (
                    <span className="ml-1">
                      - {trial.locations[0].city && trial.locations[0].country
                        ? `${trial.locations[0].city}, ${trial.locations[0].country}`
                        : trial.locations[0].city || trial.locations[0].country}
                    </span>
                  )}
                </span>
              </div>
            )}

            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  NCT ID: {trial.nctId}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                >
                  <a
                    href={trial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    Learn More
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {hasMore && (
        <div className="text-center pt-4">
          <Button onClick={onLoadMore} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Load More Trials'}
          </Button>
        </div>
      )}
    </div>
  );
}
