'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Search } from 'lucide-react';
import { TrialsQuery } from '@/types/shared';
import { useAnalyzerStore } from '@/store/useAnalyzerStore';

interface TrialsSearchFormProps {
  onSearch: (query: TrialsQuery) => void;
  isLoading?: boolean;
}

const PHASES = [
  'Early Phase 1',
  'Phase 1',
  'Phase 2',
  'Phase 3',
  'Phase 4'
] as const;

const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Australia',
  'Japan',
  'China',
  'India',
  'Brazil'
];

const COMMON_BIOMARKERS = [
  'EGFR+',
  'KRAS+',
  'TP53+',
  'ALK+',
  'HER2+',
  'ER+',
  'PR+',
  'PD-L1+',
  'BRAF+',
  'BRCA1+',
  'BRCA2+',
  'MSI-H',
  'TMB-H'
];

export default function TrialsSearchForm({ onSearch, isLoading = false }: TrialsSearchFormProps) {
  const { biomarkers: storedBiomarkers, cancerType } = useAnalyzerStore();
  const [query, setQuery] = useState<TrialsQuery>({
    condition: cancerType || '',
    biomarkers: storedBiomarkers || [],
    country: '',
    recruitingOnly: true,
    phase: [],
    age: undefined,
    sex: 'All',
    page: 1,
    pageSize: 20
  });

  const [customBiomarker, setCustomBiomarker] = useState('');

  useEffect(() => {
    if (cancerType) {
      setQuery(prev => ({ ...prev, condition: cancerType }));
    }
    if (storedBiomarkers && storedBiomarkers.length > 0) {
      setQuery(prev => ({ ...prev, biomarkers: storedBiomarkers }));
    }
  }, [cancerType, storedBiomarkers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const addBiomarker = (biomarker: string) => {
    if (biomarker && !query.biomarkers?.includes(biomarker)) {
      setQuery(prev => ({
        ...prev,
        biomarkers: [...(prev.biomarkers || []), biomarker]
      }));
    }
  };

  const removeBiomarker = (biomarker: string) => {
    setQuery(prev => ({
      ...prev,
      biomarkers: prev.biomarkers?.filter(b => b !== biomarker) || []
    }));
  };

  const addCustomBiomarker = () => {
    if (customBiomarker.trim()) {
      addBiomarker(customBiomarker.trim());
      setCustomBiomarker('');
    }
  };

  const togglePhase = (phase: string) => {
    setQuery(prev => {
      const currentPhases = prev.phase || [];
      const newPhases = currentPhases.includes(phase as "Early Phase 1" | "Phase 1" | "Phase 2" | "Phase 3" | "Phase 4")
        ? currentPhases.filter(p => p !== phase)
        : [...currentPhases, phase as "Early Phase 1" | "Phase 1" | "Phase 2" | "Phase 3" | "Phase 4"];
      return { ...prev, phase: newPhases };
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Search className="mr-2 h-5 w-5" />
          Search Clinical Trials
        </CardTitle>
        <CardDescription>
          Find relevant clinical trials based on your criteria
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Condition */}
          <div className="space-y-2">
            <Label htmlFor="condition">Medical Condition</Label>
            <Input
              id="condition"
              value={query.condition || ''}
              onChange={(e) => setQuery(prev => ({ ...prev, condition: e.target.value }))}
              placeholder="e.g., breast cancer, lung cancer"
            />
          </div>

          {/* Biomarkers */}
          <div className="space-y-2">
            <Label>Biomarkers</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {query.biomarkers?.map((biomarker) => (
                <Badge key={biomarker} variant="secondary" className="flex items-center gap-1">
                  {biomarker}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeBiomarker(biomarker)}
                  />
                </Badge>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {COMMON_BIOMARKERS.map((biomarker) => (
                <Button
                  key={biomarker}
                  type="button"
                  variant={query.biomarkers?.includes(biomarker) ? "default" : "outline"}
                  size="sm"
                  onClick={() => addBiomarker(biomarker)}
                  disabled={query.biomarkers?.includes(biomarker)}
                >
                  {biomarker}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={customBiomarker}
                onChange={(e) => setCustomBiomarker(e.target.value)}
                placeholder="Add custom biomarker"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomBiomarker())}
              />
              <Button type="button" onClick={addCustomBiomarker} variant="outline">
                Add
              </Button>
            </div>
          </div>

          {/* Country */}
          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Select
              value={query.country || 'all'}
              onValueChange={(value) => setQuery(prev => ({ ...prev, country: value === 'all' ? '' : value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {COUNTRIES.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Phase */}
          <div className="space-y-2">
            <Label>Trial Phase</Label>
            <div className="flex flex-wrap gap-2">
              {PHASES.map((phase) => (
                <Button
                  key={phase}
                  type="button"
                  variant={query.phase?.includes(phase) ? "default" : "outline"}
                  size="sm"
                  onClick={() => togglePhase(phase)}
                >
                  {phase}
                </Button>
              ))}
            </div>
          </div>

          {/* Demographics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={query.age || ''}
                onChange={(e) => setQuery(prev => ({ ...prev, age: e.target.value ? parseInt(e.target.value) : undefined }))}
                placeholder="e.g., 45"
                min="0"
                max="120"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sex">Sex</Label>
              <Select
                value={query.sex || 'All'}
                onValueChange={(value) => setQuery(prev => ({ ...prev, sex: value as "Male" | "Female" | "All" }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Options */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="recruitingOnly"
              checked={query.recruitingOnly || false}
              onCheckedChange={(checked) => setQuery(prev => ({ ...prev, recruitingOnly: !!checked }))}
            />
            <Label htmlFor="recruitingOnly">Only show recruiting trials</Label>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search Trials'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
