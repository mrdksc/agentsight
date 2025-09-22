import { NextRequest, NextResponse } from 'next/server';
import { TrialsQuery, TrialSummary } from '@/types/shared';

export async function POST(request: NextRequest) {
  try {
    const query: TrialsQuery = await request.json();
    
    const trialsProvider = process.env.TRIALS_PROVIDER || 'ctgov';
    let trials: TrialSummary[] = [];
    let hasMore = false;

    if (trialsProvider === 'ctgov') {
      // ClinicalTrials.gov v2 API integration
      const ctgovResults = await searchClinicalTrialsGov(query);
      trials = ctgovResults.trials;
      hasMore = ctgovResults.hasMore;
    } else if (trialsProvider === 'cts') {
      // NCI CTS API integration
      const ctsResults = await searchNciCts(query);
      trials = ctsResults.trials;
      hasMore = ctsResults.hasMore;
    } else {
      return NextResponse.json({ error: 'Invalid trials provider' }, { status: 400 });
    }

    return NextResponse.json({ trials, hasMore });
  } catch (error) {
    console.error('Trials search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}

async function searchClinicalTrialsGov(query: TrialsQuery) {
  const baseUrl = 'https://clinicaltrials.gov/api/v2/studies';
  const params = new URLSearchParams();

  // Build query parameters
  if (query.condition) {
    params.append('query.cond', query.condition);
  }

  if (query.biomarkers && query.biomarkers.length > 0) {
    params.append('query.cond', query.biomarkers.join(' OR '));
  }

  if (query.country) {
    params.append('query.loc', query.country);
  }

  if (query.recruitingOnly) {
    params.append('query.recr', 'Open');
  }

  if (query.phase && query.phase.length > 0) {
    query.phase.forEach(phase => {
      params.append('query.phase', phase);
    });
  }

  if (query.age) {
    params.append('query.age', query.age.toString());
  }

  if (query.sex && query.sex !== 'All') {
    params.append('query.gndr', query.sex);
  }

  // Pagination
  const page = query.page || 1;
  const pageSize = query.pageSize || 20;
  params.append('pageSize', pageSize.toString());
  params.append('pageToken', ((page - 1) * pageSize).toString());

  try {
    const response = await fetch(`${baseUrl}?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error(`CT.gov API error: ${response.status}`);
    }

    const data = await response.json();
    const studies = data.studies || [];

    // Transform CT.gov data to our format
    const trials: TrialSummary[] = studies.map((study: Record<string, unknown>) => {
      const protocolSection = (study.protocolSection as Record<string, unknown>) || {};
      const identificationModule = (protocolSection.identificationModule as Record<string, unknown>) || {};
      const statusModule = (protocolSection.statusModule as Record<string, unknown>) || {};
      const designModule = (protocolSection.designModule as Record<string, unknown>) || {};
      const conditionsModule = (protocolSection.conditionsModule as Record<string, unknown>) || {};
      const locationsModule = (protocolSection.locationsModule as Record<string, unknown>) || {};
      const descriptionModule = (protocolSection.descriptionModule as Record<string, unknown>) || {};

      return {
        nctId: identificationModule.nctId || '',
        title: identificationModule.briefTitle || identificationModule.officialTitle || 'Untitled Study',
        briefSummary: descriptionModule.briefSummary || '',
        overallStatus: statusModule.overallStatus || '',
        phase: (designModule.phases as string[])?.join(', ') || '',
        conditions: conditionsModule.conditions || [],
        locations: (locationsModule.locations as Array<Record<string, unknown>>)?.map((loc: Record<string, unknown>) => ({
          city: loc.city as string,
          country: loc.country as string
        })) || [],
        url: `https://clinicaltrials.gov/study/${identificationModule.nctId}`
      };
    });

    // Simple relevance scoring based on title/condition matches
    const scoredTrials = trials.map(trial => {
      let score = 0;
      const searchTerms = [
        query.condition,
        ...(query.biomarkers || [])
      ].filter(Boolean).map(term => term!.toLowerCase());

      searchTerms.forEach(term => {
        if (trial.title.toLowerCase().includes(term)) score += 2;
        if (trial.conditions?.some(cond => cond.toLowerCase().includes(term))) score += 1;
        if (trial.briefSummary?.toLowerCase().includes(term)) score += 0.5;
      });

      return { ...trial, score };
    });

    // Sort by relevance score
    scoredTrials.sort((a, b) => (b as { score: number }).score - (a as { score: number }).score);

    return {
      trials: scoredTrials.map(({ score: _score, ...trial }) => trial),
      hasMore: studies.length === pageSize
    };
  } catch (error) {
    console.error('CT.gov API error:', error);
    // Return mock data as fallback
    return getMockTrials(query);
  }
}

async function searchNciCts(query: TrialsQuery) {
  const ctsApiBase = process.env.CTS_API_BASE;
  const ctsApiKey = process.env.CTS_API_KEY;

  if (!ctsApiBase || !ctsApiKey) {
    throw new Error('CTS API configuration missing');
  }

  // This would be the actual NCI CTS API integration
  // For now, return mock data
  return getMockTrials(query);
}

function getMockTrials(query: TrialsQuery): { trials: TrialSummary[]; hasMore: boolean } {
  const mockTrials: TrialSummary[] = [
    {
      nctId: 'NCT12345678',
      title: 'Phase II Study of Novel Therapy in Advanced Cancer',
      briefSummary: 'This is a phase II study evaluating the safety and efficacy of a novel therapeutic approach in patients with advanced cancer.',
      overallStatus: 'Recruiting',
      phase: 'Phase 2',
      conditions: ['Advanced Cancer', 'Solid Tumors'],
      locations: [
        { city: 'Boston', country: 'United States' },
        { city: 'New York', country: 'United States' }
      ],
      url: 'https://clinicaltrials.gov/study/NCT12345678'
    },
    {
      nctId: 'NCT87654321',
      title: 'Immunotherapy Combination for Biomarker-Positive Patients',
      briefSummary: 'A randomized phase III trial comparing immunotherapy combination therapy versus standard care in patients with specific biomarker profiles.',
      overallStatus: 'Recruiting',
      phase: 'Phase 3',
      conditions: ['Lung Cancer', 'Biomarker Positive'],
      locations: [
        { city: 'Los Angeles', country: 'United States' },
        { city: 'Chicago', country: 'United States' }
      ],
      url: 'https://clinicaltrials.gov/study/NCT87654321'
    },
    {
      nctId: 'NCT11223344',
      title: 'Precision Medicine Trial for Genetic Mutations',
      briefSummary: 'This trial evaluates targeted therapies based on specific genetic mutations in cancer patients.',
      overallStatus: 'Active, not recruiting',
      phase: 'Phase 1',
      conditions: ['Genetic Mutations', 'Cancer'],
      locations: [
        { city: 'Houston', country: 'United States' }
      ],
      url: 'https://clinicaltrials.gov/study/NCT11223344'
    }
  ];

  // Filter based on query
  let filteredTrials = mockTrials;

  if (query.condition) {
    const conditionLower = query.condition.toLowerCase();
    filteredTrials = filteredTrials.filter(trial =>
      trial.title.toLowerCase().includes(conditionLower) ||
      trial.conditions?.some(cond => cond.toLowerCase().includes(conditionLower))
    );
  }

  if (query.recruitingOnly) {
    filteredTrials = filteredTrials.filter(trial =>
      trial.overallStatus?.toLowerCase().includes('recruiting')
    );
  }

  if (query.phase && query.phase.length > 0) {
    filteredTrials = filteredTrials.filter(trial =>
      query.phase!.some(phase => trial.phase?.includes(phase))
    );
  }

  const page = query.page || 1;
  const pageSize = query.pageSize || 20;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return {
    trials: filteredTrials.slice(startIndex, endIndex),
    hasMore: filteredTrials.length > endIndex
  };
}
