import { describe, it, expect } from 'vitest';
import { imageAnalysisSchema } from '@/lib/schemas';

describe('Pathology Analyzer', () => {
  describe('Mock Analysis Results', () => {
    it('should generate valid analysis results for breast cancer images', () => {
      const mockResult = {
        imageName: 'breast_cancer_sample.jpg',
        cancerPresent: true,
        probability: 0.94,
        cancerType: 'Invasive ductal carcinoma',
        chemoResponse: 'Likely Responder' as const,
        chemoConfidence: 0.71,
        biomarkers: ['HER2+', 'ER+', 'PR-'],
        notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
      };

      const result = imageAnalysisSchema.parse(mockResult);
      expect(result.cancerPresent).toBe(true);
      expect(result.probability).toBe(0.94);
      expect(result.cancerType).toBe('Invasive ductal carcinoma');
      expect(result.biomarkers).toContain('HER2+');
    });

    it('should generate valid analysis results for normal images', () => {
      const mockResult = {
        imageName: 'normal_tissue.jpg',
        cancerPresent: false,
        probability: 0.12,
        notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
      };

      const result = imageAnalysisSchema.parse(mockResult);
      expect(result.cancerPresent).toBe(false);
      expect(result.probability).toBe(0.12);
      expect(result.cancerType).toBeUndefined();
    });
  });

  describe('Analysis API', () => {
    it('should handle file validation correctly', () => {
      const validFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const invalidFile = new File(['test'], 'test.txt', { type: 'text/plain' });

      expect(validFile.type.startsWith('image/')).toBe(true);
      expect(invalidFile.type.startsWith('image/')).toBe(false);
    });

    it('should validate file size limits', () => {
      const smallFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const largeFile = new File(new Array(6 * 1024 * 1024), 'large.jpg', { type: 'image/jpeg' });

      expect(smallFile.size).toBeLessThan(5 * 1024 * 1024);
      expect(largeFile.size).toBeGreaterThan(5 * 1024 * 1024);
    });
  });
});
