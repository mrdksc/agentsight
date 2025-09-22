export type Biomarker = string;

export interface ImageAnalysis {
  imageName: string;
  cancerPresent: boolean;
  probability: number; // 0..1
  cancerType?: string;
  chemoResponse?: "Likely Responder" | "Likely Non-Responder";
  chemoConfidence?: number; // 0..1
  biomarkers?: Biomarker[];
  notes?: string;
}

export interface TrialsQuery {
  condition?: string;
  biomarkers?: string[];
  country?: string;
  recruitingOnly?: boolean;
  phase?: ("Early Phase 1" | "Phase 1" | "Phase 2" | "Phase 3" | "Phase 4")[];
  age?: number;
  sex?: "Male" | "Female" | "All";
  page?: number;
  pageSize?: number;
}

export interface TrialSummary {
  nctId: string;
  title: string;
  briefSummary?: string;
  overallStatus?: string;
  phase?: string;
  conditions?: string[];
  locations?: { city?: string; country?: string }[];
  url: string;
}
