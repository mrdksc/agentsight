'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search } from 'lucide-react';
import TrialsSearchForm from '@/components/TrialsSearchForm';
import TrialsList from '@/components/TrialsList';
import Disclaimer from '@/components/Disclaimer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { TrialsQuery, TrialSummary } from '@/types/shared';
import { useAnalyzerStore } from '@/store/useAnalyzerStore';

export default function TrialMatcherPage() {
  const [trials, setTrials] = useState<TrialSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuery, setCurrentQuery] = useState<TrialsQuery | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const { lastAnalysis } = useAnalyzerStore();

  const embedUrl = process.env.NEXT_PUBLIC_TRIAL_MATCHER_EMBED_URL;

  const searchTrials = async (query: TrialsQuery) => {
    setIsLoading(true);
    setCurrentQuery(query);
    setCurrentPage(1);

    try {
      const response = await fetch('/api/trials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(query),
      });

      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setTrials(data.trials || []);
      setHasMore(data.hasMore || false);
    } catch (error) {
      console.error('Search error:', error);
      setTrials([]);
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreTrials = async () => {
    if (!currentQuery || isLoading) return;

    setIsLoading(true);
    const nextPage = currentPage + 1;
    const query = { ...currentQuery, page: nextPage };

    try {
      const response = await fetch('/api/trials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(query),
      });

      if (!response.ok) {
        throw new Error('Load more failed');
      }

      const data = await response.json();
      setTrials(prev => [...prev, ...(data.trials || [])]);
      setHasMore(data.hasMore || false);
      setCurrentPage(nextPage);
    } catch (error) {
      console.error('Load more error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Trial Matcher' }]} />
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Search className="h-12 w-12 text-brand mr-4" />
              <h1 className="text-4xl font-bold text-fg">Trial Matcher</h1>
            </div>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Find relevant clinical trials based on patient characteristics, biomarkers, and medical conditions.
            </p>
          </div>

          <Disclaimer />

          {lastAnalysis.length > 0 && (
            <div className="mb-8 p-4 bg-brand-50 border border-brand-200 rounded-lg">
              <h3 className="font-semibold text-fg mb-2">Previous Analysis Results Available</h3>
              <p className="text-sm text-muted-foreground mb-2">
                We found {lastAnalysis.length} analysis result{lastAnalysis.length !== 1 ? 's' : ''} from your pathology analysis.
                The search form has been pre-filled with relevant information.
              </p>
            </div>
          )}

          <Tabs defaultValue="native" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="native">Native Search</TabsTrigger>
              <TabsTrigger value="embedded" disabled={!embedUrl}>
                Embedded UI {!embedUrl && '(Not Available)'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="native" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <TrialsSearchForm onSearch={searchTrials} isLoading={isLoading} />
                </div>
                <div className="lg:col-span-2">
                  <TrialsList
                    trials={trials}
                    isLoading={isLoading}
                    onLoadMore={loadMoreTrials}
                    hasMore={hasMore}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="embedded">
              {embedUrl ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <p className="text-muted-foreground mb-4">
                      Using embedded trial matcher interface
                    </p>
                    <iframe
                      src={embedUrl}
                      className="w-full h-[800px] border rounded-lg"
                      title="Embedded Trial Matcher"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    Embedded trial matcher is not configured. Please use the native search instead.
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
