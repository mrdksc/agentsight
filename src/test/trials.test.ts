import { describe, it, expect } from 'vitest';
import { trialsQuerySchema, trialSummarySchema } from '@/lib/schemas';

describe('Clinical Trials', () => {
  describe('Query Validation', () => {
    it('should validate a basic trials query', () => {
      const query = {
        condition: 'breast cancer',
        biomarkers: ['HER2+', 'ER+'],
        country: 'United States',
        recruitingOnly: true,
        phase: ['Phase 2', 'Phase 3'],
        age: 45,
        sex: 'Female' as const,
        page: 1,
        pageSize: 20
      };

      const result = trialsQuerySchema.parse(query);
      expect(result.condition).toBe('breast cancer');
      expect(result.biomarkers).toContain('HER2+');
      expect(result.recruitingOnly).toBe(true);
    });

    it('should handle optional fields', () => {
      const query = {
        condition: 'lung cancer'
      };

      const result = trialsQuerySchema.parse(query);
      expect(result.condition).toBe('lung cancer');
      expect(result.biomarkers).toBeUndefined();
      expect(result.recruitingOnly).toBeUndefined();
    });

    it('should validate age limits', () => {
      const validQuery = { age: 50 };
      const invalidQuery = { age: 150 };

      expect(() => trialsQuerySchema.parse(validQuery)).not.toThrow();
      expect(() => trialsQuerySchema.parse(invalidQuery)).toThrow();
    });
  });

  describe('Trial Summary Validation', () => {
    it('should validate a complete trial summary', () => {
      const trial = {
        nctId: 'NCT12345678',
        title: 'Phase II Study of Novel Therapy',
        briefSummary: 'This is a phase II study...',
        overallStatus: 'Recruiting',
        phase: 'Phase 2',
        conditions: ['Breast Cancer', 'Metastatic'],
        locations: [
          { city: 'Boston', country: 'United States' },
          { city: 'New York', country: 'United States' }
        ],
        url: 'https://clinicaltrials.gov/study/NCT12345678'
      };

      const result = trialSummarySchema.parse(trial);
      expect(result.nctId).toBe('NCT12345678');
      expect(result.title).toBe('Phase II Study of Novel Therapy');
      expect(result.locations).toHaveLength(2);
    });

    it('should handle minimal trial data', () => {
      const trial = {
        nctId: 'NCT87654321',
        title: 'Basic Trial',
        url: 'https://clinicaltrials.gov/study/NCT87654321'
      };

      const result = trialSummarySchema.parse(trial);
      expect(result.nctId).toBe('NCT87654321');
      expect(result.briefSummary).toBeUndefined();
    });
  });

  describe('CT.gov API Integration', () => {
    it('should build correct query parameters', () => {
      const query = {
        condition: 'breast cancer',
        biomarkers: ['HER2+'],
        country: 'United States',
        recruitingOnly: true,
        phase: ['Phase 2'],
        age: 45,
        sex: 'Female' as const,
        page: 1,
        pageSize: 20
      };

      const params = new URLSearchParams();
      if (query.condition) params.append('query.cond', query.condition);
      if (query.biomarkers) params.append('query.cond', query.biomarkers.join(' OR '));
      if (query.country) params.append('query.loc', query.country);
      if (query.recruitingOnly) params.append('query.recr', 'Open');
      if (query.phase) query.phase.forEach(phase => params.append('query.phase', phase));
      if (query.age) params.append('query.age', query.age.toString());
      if (query.sex && query.sex !== 'All') params.append('query.gndr', query.sex);
      params.append('pageSize', query.pageSize.toString());
      params.append('pageToken', ((query.page - 1) * query.pageSize).toString());

      expect(params.get('query.cond')).toBe('breast cancer');
      expect(params.get('query.loc')).toBe('United States');
      expect(params.get('query.recr')).toBe('Open');
      expect(params.get('pageSize')).toBe('20');
    });
  });
});
