'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import SecondaryNav from '@/components/SecondaryNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Upload, CheckCircle, FileText } from 'lucide-react';
import { challengeSubmissionSchema } from '@/lib/schemas';
import { toast } from 'sonner';

interface SubmitPageProps {
  params: {
    slug: string;
  };
}

export default function SubmitPage({ params }: SubmitPageProps) {
  const [formData, setFormData] = useState({
    team: '',
    email: '',
    githubUrl: '',
    notes: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();

  const navItems = [
    { label: 'Overview', href: `/challenges/${params.slug}` },
    { label: 'Datasets', href: `/challenges/${params.slug}/datasets` },
    { label: 'Rules', href: `/challenges/${params.slug}/rules` },
    { label: 'Leaderboard', href: `/challenges/${params.slug}/leaderboard` },
    { label: 'Register', href: `/challenges/${params.slug}/register` },
    { label: 'Submit', href: `/challenges/${params.slug}/submit` }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form data
      const validatedData = challengeSubmissionSchema.parse(formData);

      const formDataToSend = new FormData();
      formDataToSend.append('team', validatedData.team);
      formDataToSend.append('email', validatedData.email);
      if (validatedData.githubUrl) {
        formDataToSend.append('githubUrl', validatedData.githubUrl);
      }
      if (validatedData.notes) {
        formDataToSend.append('notes', validatedData.notes);
      }
      if (file) {
        formDataToSend.append('file', file);
      }

      const response = await fetch(`/api/challenges/${params.slug}/submit`, {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setIsSubmitted(true);
      toast.success('Successfully submitted your solution!');
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 100 * 1024 * 1024) { // 100MB limit
        toast.error('File size must be less than 100MB');
        return;
      }
      setFile(selectedFile);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[
            { label: 'Challenges', href: '/challenges' },
            { label: 'Pathology QA 2025', href: `/challenges/${params.slug}` },
            { label: 'Submit' }
          ]} />

          <SecondaryNav challengeSlug={params.slug} items={navItems} />

          <div className="max-w-2xl mx-auto py-8">
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-fg mb-4">Submission Successful!</h1>
                <p className="text-muted-foreground mb-6">
                  Your solution has been submitted for evaluation. You will receive
                  a confirmation email and updates on the evaluation progress.
                </p>
                <div className="space-y-4">
                  <Button
                    onClick={() => router.push(`/challenges/${params.slug}/leaderboard`)}
                    className="bg-brand hover:bg-brand-600"
                  >
                    View Leaderboard
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push(`/challenges/${params.slug}`)}
                  >
                    Back to Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { label: 'Challenges', href: '/challenges' },
          { label: 'Pathology QA 2025', href: `/challenges/${params.slug}` },
          { label: 'Submit' }
        ]} />

        <SecondaryNav challengeSlug={params.slug} items={navItems} />

        <div className="max-w-2xl mx-auto py-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2 text-brand" />
                Submit Solution
              </CardTitle>
              <CardDescription>
                Submit your solution for the Pathology QA 2025 challenge
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="team">Team Name *</Label>
                  <Input
                    id="team"
                    name="team"
                    value={formData.team}
                    onChange={handleInputChange}
                    placeholder="Enter your team name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="githubUrl">GitHub Repository URL</Label>
                  <Input
                    id="githubUrl"
                    name="githubUrl"
                    type="url"
                    value={formData.githubUrl}
                    onChange={handleInputChange}
                    placeholder="https://github.com/username/repository"
                  />
                  <p className="text-xs text-muted-foreground">
                    Optional: Link to your code repository
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file">Solution File *</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload your solution as a ZIP file (max 100MB)
                    </p>
                    <Input
                      id="file"
                      type="file"
                      accept=".zip"
                      onChange={handleFileChange}
                      className="max-w-xs mx-auto"
                      required
                    />
                    {file && (
                      <p className="text-sm text-brand mt-2">
                        Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Describe your approach, methodology, or any additional information..."
                    rows={4}
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Submission Requirements</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• ZIP file containing all code and model files</li>
                    <li>• Include requirements.txt or environment.yml</li>
                    <li>• Provide README with setup instructions</li>
                    <li>• Include prediction results on test set</li>
                    <li>• Maximum file size: 100MB</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand hover:bg-brand-600"
                  disabled={isSubmitting || !file}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Solution'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
