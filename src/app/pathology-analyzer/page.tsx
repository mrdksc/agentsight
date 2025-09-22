'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Microscope, Loader2 } from 'lucide-react';
import FileDropZone from '@/components/FileDropZone';
import AnalyzeResults from '@/components/AnalyzeResults';
import Disclaimer from '@/components/Disclaimer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { ImageAnalysis } from '@/types/shared';
import { useAnalyzerStore } from '@/store/useAnalyzerStore';
import { toast } from 'sonner';

export default function PathologyAnalyzerPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<ImageAnalysis[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const router = useRouter();
  const { setLastAnalysis, setBiomarkers, setCancerType } = useAnalyzerStore();

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
  };

  const handleAnalyze = async () => {
    if (files.length === 0) {
      toast.error('Please select at least one image to analyze');
      return;
    }

    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const analysisResults: ImageAnalysis[] = await response.json();
      setResults(analysisResults);
      toast.success(`Successfully analyzed ${analysisResults.length} image(s)`);
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleUseInTrialMatcher = () => {
    // Extract biomarkers and cancer types from results
    const allBiomarkers = results.flatMap(result => result.biomarkers || []);
    const cancerTypes = results
      .filter(result => result.cancerType)
      .map(result => result.cancerType!);

    // Store results in Zustand store
    setLastAnalysis(results);
    setBiomarkers([...new Set(allBiomarkers)]);
    setCancerType(cancerTypes[0] || null);

    // Navigate to trial matcher
    router.push('/trial-matcher');
  };

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Pathology Analyzer' }]} />
        
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Microscope className="h-12 w-12 text-brand mr-4" />
              <h1 className="text-4xl font-bold text-fg">Pathology Analyzer</h1>
            </div>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Upload pathology images for AI-powered analysis including cancer detection,
              biomarker identification, and treatment response prediction.
            </p>
          </div>

          <Disclaimer />

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Upload Images</CardTitle>
              <CardDescription>
                Select up to 5 pathology images (JPG or PNG, max 5MB each) for analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileDropZone
                onFilesChange={handleFilesChange}
                maxFiles={5}
                maxSize={5}
              />
              <div className="mt-6 flex justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={files.length === 0 || isAnalyzing}
                  size="lg"
                  className="bg-brand hover:bg-brand-600"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Microscope className="mr-2 h-5 w-5" />
                      Analyze Images
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {results.length > 0 && (
            <AnalyzeResults
              results={results}
              onUseInTrialMatcher={handleUseInTrialMatcher}
            />
          )}
        </div>
      </div>
    </div>
  );
}
