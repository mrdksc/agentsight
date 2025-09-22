import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import SecondaryNav from '@/components/SecondaryNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Database, Info } from 'lucide-react';

const prisma = new PrismaClient();

async function getChallenge(slug: string) {
  try {
    const challenge = await prisma.challenge.findUnique({
      where: { slug }
    });
    return challenge;
  } catch (error) {
    console.error('Error fetching challenge:', error);
    return null;
  }
}

interface DatasetsPageProps {
  params: {
    slug: string;
  };
}

export default async function DatasetsPage({ params }: DatasetsPageProps) {
  const challenge = await getChallenge(params.slug);

  if (!challenge) {
    notFound();
  }

  const navItems = [
    { label: 'Overview', href: `/challenges/${params.slug}` },
    { label: 'Datasets', href: `/challenges/${params.slug}/datasets` },
    { label: 'Rules', href: `/challenges/${params.slug}/rules` },
    { label: 'Leaderboard', href: `/challenges/${params.slug}/leaderboard` },
    { label: 'Register', href: `/challenges/${params.slug}/register` },
    { label: 'Submit', href: `/challenges/${params.slug}/submit` }
  ];

  const datasets = [
    {
      id: '1',
      name: 'Training Dataset',
      description: 'Main training dataset with labeled pathology images',
      size: '2.5 GB',
      format: 'ZIP',
      samples: '10,000 images',
      downloadUrl: '#'
    },
    {
      id: '2',
      name: 'Validation Dataset',
      description: 'Validation set for model evaluation',
      size: '500 MB',
      format: 'ZIP',
      samples: '2,000 images',
      downloadUrl: '#'
    },
    {
      id: '3',
      name: 'Test Dataset',
      description: 'Test dataset for final evaluation (labels not provided)',
      size: '1.2 GB',
      format: 'ZIP',
      samples: '5,000 images',
      downloadUrl: '#'
    },
    {
      id: '4',
      name: 'Metadata',
      description: 'Additional metadata and annotations',
      size: '50 MB',
      format: 'CSV',
      samples: 'Patient information',
      downloadUrl: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { label: 'Challenges', href: '/challenges' },
          { label: challenge.title, href: `/challenges/${params.slug}` },
          { label: 'Datasets' }
        ]} />

        <SecondaryNav challengeSlug={params.slug} items={navItems} />

        <div className="max-w-4xl mx-auto py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-fg mb-4">Challenge Datasets</h1>
            <p className="text-muted-foreground">
              Download the datasets for {challenge.title} challenge. Make sure to read the
              data usage guidelines before downloading.
            </p>
          </div>

          <div className="space-y-6">
            {datasets.map((dataset) => (
              <Card key={dataset.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center">
                        <Database className="h-5 w-5 mr-2 text-brand" />
                        {dataset.name}
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {dataset.description}
                      </CardDescription>
                    </div>
                    <Button asChild>
                      <a href={dataset.downloadUrl}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </a>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Size:</span>
                      <p className="text-muted-foreground">{dataset.size}</p>
                    </div>
                    <div>
                      <span className="font-medium">Format:</span>
                      <p className="text-muted-foreground">{dataset.format}</p>
                    </div>
                    <div>
                      <span className="font-medium">Samples:</span>
                      <p className="text-muted-foreground">{dataset.samples}</p>
                    </div>
                    <div>
                      <span className="font-medium">Type:</span>
                      <p className="text-muted-foreground">Pathology Images</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Info className="h-5 w-5 mr-2 text-brand" />
                Data Usage Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Usage Rights</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Data is provided for research purposes only</li>
                    <li>Commercial use is strictly prohibited</li>
                    <li>Data must not be redistributed or shared</li>
                    <li>All participants must agree to the terms of use</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Data Format</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Images are provided in high-resolution format</li>
                    <li>Labels are provided in CSV format</li>
                    <li>Metadata includes patient demographics and clinical information</li>
                    <li>All data is anonymized and de-identified</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Submission Requirements</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Models must be trained only on provided datasets</li>
                    <li>External data sources are not allowed</li>
                    <li>All code and models must be submitted for verification</li>
                    <li>Results must be reproducible</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
