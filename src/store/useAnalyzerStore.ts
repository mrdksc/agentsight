'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ImageAnalysis } from '@/types/shared';

interface AnalyzerState {
  lastAnalysis: ImageAnalysis[];
  biomarkers: string[];
  cancerType: string | null;
  setLastAnalysis: (analysis: ImageAnalysis[]) => void;
  setBiomarkers: (biomarkers: string[]) => void;
  setCancerType: (cancerType: string | null) => void;
  clearResults: () => void;
}

export const useAnalyzerStore = create<AnalyzerState>()(
  persist(
    (set) => ({
      lastAnalysis: [],
      biomarkers: [],
      cancerType: null,
      setLastAnalysis: (analysis) => set({ lastAnalysis: analysis }),
      setBiomarkers: (biomarkers) => set({ biomarkers }),
      setCancerType: (cancerType) => set({ cancerType }),
      clearResults: () => set({ 
        lastAnalysis: [], 
        biomarkers: [], 
        cancerType: null 
      }),
    }),
    {
      name: 'pathologyFindings:v1',
    }
  )
);
