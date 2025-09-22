import { NextRequest, NextResponse } from 'next/server';
import { ImageAnalysis } from '@/types/shared';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];

    if (files.length === 0) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    // Validate files
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        return NextResponse.json({ error: 'Only image files are allowed' }, { status: 400 });
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        return NextResponse.json({ error: 'File size must be less than 5MB' }, { status: 400 });
      }
    }

    const mlProvider = process.env.ML_PROVIDER || 'mock';
    let results: ImageAnalysis[] = [];

    if (mlProvider === 'mock') {
      // Generate mock results based on filename patterns
      results = files.map((file) => {
        const filename = file.name.toLowerCase();
        
        if (filename.includes('breast')) {
          return {
            imageName: file.name,
            cancerPresent: true,
            probability: 0.94,
            cancerType: 'Invasive ductal carcinoma',
            chemoResponse: 'Likely Responder',
            chemoConfidence: 0.71,
            biomarkers: ['HER2+', 'ER+', 'PR-'],
            notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
          };
        } else if (filename.includes('lung')) {
          return {
            imageName: file.name,
            cancerPresent: true,
            probability: 0.87,
            cancerType: 'Adenocarcinoma',
            chemoResponse: 'Likely Non-Responder',
            chemoConfidence: 0.63,
            biomarkers: ['EGFR+', 'ALK-', 'PD-L1+'],
            notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
          };
        } else if (filename.includes('prostate')) {
          return {
            imageName: file.name,
            cancerPresent: true,
            probability: 0.76,
            cancerType: 'Adenocarcinoma',
            chemoResponse: 'Likely Responder',
            chemoConfidence: 0.58,
            biomarkers: ['PSA+', 'Gleason 7'],
            notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
          };
        } else if (filename.includes('normal') || filename.includes('healthy')) {
          return {
            imageName: file.name,
            cancerPresent: false,
            probability: 0.12,
            notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
          };
        } else {
          // Random mock result for other files
          const cancerPresent = Math.random() > 0.3;
          return {
            imageName: file.name,
            cancerPresent,
            probability: cancerPresent ? 0.6 + Math.random() * 0.3 : Math.random() * 0.4,
            cancerType: cancerPresent ? ['Adenocarcinoma', 'Squamous cell carcinoma', 'Large cell carcinoma'][Math.floor(Math.random() * 3)] : undefined,
            chemoResponse: cancerPresent ? (Math.random() > 0.5 ? 'Likely Responder' : 'Likely Non-Responder') : undefined,
            chemoConfidence: cancerPresent ? 0.5 + Math.random() * 0.4 : undefined,
            biomarkers: cancerPresent ? ['EGFR+', 'KRAS+', 'TP53+', 'ALK+'].slice(0, Math.floor(Math.random() * 3) + 1) : undefined,
            notes: 'Synthetic analysis result for demonstration purposes. This is not a real medical diagnosis.'
          };
        }
      });
    } else if (mlProvider === 'http') {
      // Real ML API integration
      const mlApiUrl = process.env.ML_API_URL;
      const mlApiKey = process.env.ML_API_KEY;

      if (!mlApiUrl || !mlApiKey) {
        return NextResponse.json({ error: 'ML API configuration missing' }, { status: 500 });
      }

      // Convert files to base64 and send to ML API
      const base64Images = await Promise.all(
        files.map(async (file) => {
          const buffer = await file.arrayBuffer();
          return Buffer.from(buffer).toString('base64');
        })
      );

      const response = await fetch(mlApiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${mlApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: base64Images,
          filenames: files.map(f => f.name)
        }),
      });

      if (!response.ok) {
        throw new Error('ML API request failed');
      }

      results = await response.json();
    } else {
      return NextResponse.json({ error: 'Invalid ML provider' }, { status: 400 });
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
