import { z } from "zod";

export const biomarkerSchema = z.string();

export const imageAnalysisSchema = z.object({
  imageName: z.string(),
  cancerPresent: z.boolean(),
  probability: z.number().min(0).max(1),
  cancerType: z.string().optional(),
  chemoResponse: z.enum(["Likely Responder", "Likely Non-Responder"]).optional(),
  chemoConfidence: z.number().min(0).max(1).optional(),
  biomarkers: z.array(biomarkerSchema).optional(),
  notes: z.string().optional(),
});

export const trialsQuerySchema = z.object({
  condition: z.string().optional(),
  biomarkers: z.array(z.string()).optional(),
  country: z.string().optional(),
  recruitingOnly: z.boolean().optional(),
  phase: z.array(z.enum(["Early Phase 1", "Phase 1", "Phase 2", "Phase 3", "Phase 4"])).optional(),
  age: z.number().min(0).max(120).optional(),
  sex: z.enum(["Male", "Female", "All"]).optional(),
  page: z.number().min(1).optional(),
  pageSize: z.number().min(1).max(100).optional(),
});

export const trialSummarySchema = z.object({
  nctId: z.string(),
  title: z.string(),
  briefSummary: z.string().optional(),
  overallStatus: z.string().optional(),
  phase: z.string().optional(),
  conditions: z.array(z.string()).optional(),
  locations: z.array(z.object({
    city: z.string().optional(),
    country: z.string().optional(),
  })).optional(),
  url: z.string().url(),
});

export const challengeRegistrationSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  org: z.string().min(1),
});

export const challengeSubmissionSchema = z.object({
  team: z.string().min(1),
  email: z.string().email(),
  githubUrl: z.string().url().optional(),
  notes: z.string().optional(),
});
