'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ImageAnalysis } from '@/types/shared';
import { Microscope, AlertCircle, CheckCircle, TrendingUp, TrendingDown } from 'lucide-react';

interface AnalyzeResultsProps {
  results: ImageAnalysis[];
  onUseInTrialMatcher: () => void;
}

export default function AnalyzeResults({ results, onUseInTrialMatcher }: AnalyzeResultsProps) {
  if (results.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-fg">Analysis Results</h3>
        <Button onClick={onUseInTrialMatcher} className="bg-brand hover:bg-brand-600">
          <Microscope className="mr-2 h-4 w-4" />
          Use Results in Trial Matcher
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <Card key={index} className="border-brand/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="truncate">{result.imageName}</span>
                {result.cancerPresent ? (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cancer Detection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Cancer Present:</span>
                  <Badge variant={result.cancerPresent ? "destructive" : "secondary"}>
                    {result.cancerPresent ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      result.cancerPresent ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${result.probability * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Confidence: {(result.probability * 100).toFixed(1)}%
                </p>
              </div>

              {/* Cancer Type */}
              {result.cancerType && (
                <div>
                  <span className="text-sm font-medium">Cancer Type:</span>
                  <p className="text-sm text-muted-foreground">{result.cancerType}</p>
                </div>
              )}

              {/* Chemotherapy Response */}
              {result.chemoResponse && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Chemo Response:</span>
                    <div className="flex items-center space-x-1">
                      {result.chemoResponse === "Likely Responder" ? (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      )}
                      <Badge variant={result.chemoResponse === "Likely Responder" ? "default" : "destructive"}>
                        {result.chemoResponse}
                      </Badge>
                    </div>
                  </div>
                  {result.chemoConfidence && (
                    <p className="text-xs text-muted-foreground">
                      Confidence: {(result.chemoConfidence * 100).toFixed(1)}%
                    </p>
                  )}
                </div>
              )}

              {/* Biomarkers */}
              {result.biomarkers && result.biomarkers.length > 0 && (
                <div>
                  <span className="text-sm font-medium">Biomarkers:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {result.biomarkers.map((biomarker, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {biomarker}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {result.notes && (
                <div>
                  <span className="text-sm font-medium">Notes:</span>
                  <p className="text-sm text-muted-foreground mt-1">{result.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
