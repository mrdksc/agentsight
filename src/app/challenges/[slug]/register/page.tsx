'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import SecondaryNav from '@/components/SecondaryNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Users, CheckCircle } from 'lucide-react';
import { challengeRegistrationSchema } from '@/lib/schemas';
import { toast } from 'sonner';

interface RegisterPageProps {
  params: {
    slug: string;
  };
}

export default function RegisterPage({ params }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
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
      const validatedData = challengeRegistrationSchema.parse(formData);

      const response = await fetch(`/api/challenges/${params.slug}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validatedData),
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      setIsRegistered(true);
      toast.success('Successfully registered for the challenge!');
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isRegistered) {
    return (
      <div className="min-h-screen bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[
            { label: 'Challenges', href: '/challenges' },
            { label: 'Pathology QA 2025', href: `/challenges/${params.slug}` },
            { label: 'Register' }
          ]} />

          <SecondaryNav challengeSlug={params.slug} items={navItems} />

          <div className="max-w-2xl mx-auto py-8">
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-fg mb-4">Registration Successful!</h1>
                <p className="text-muted-foreground mb-6">
                  You have successfully registered for the Pathology QA 2025 challenge.
                  You will receive a confirmation email shortly.
                </p>
                <div className="space-y-4">
                  <Button
                    onClick={() => router.push(`/challenges/${params.slug}/datasets`)}
                    className="bg-brand hover:bg-brand-600"
                  >
                    Download Datasets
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
          { label: 'Register' }
        ]} />

        <SecondaryNav challengeSlug={params.slug} items={navItems} />

        <div className="max-w-2xl mx-auto py-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-brand" />
                Register for Challenge
              </CardTitle>
              <CardDescription>
                Join the Pathology QA 2025 challenge and compete for the $10,000 prize
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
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
                  <Label htmlFor="org">Organization *</Label>
                  <Input
                    id="org"
                    name="org"
                    value={formData.org}
                    onChange={handleInputChange}
                    placeholder="Enter your organization or institution"
                    required
                  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">Registration Terms</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• You agree to participate in good faith and follow all challenge rules</li>
                    <li>• You will not share or redistribute challenge datasets</li>
                    <li>• You understand that submissions will be evaluated fairly and transparently</li>
                    <li>• You consent to receive challenge-related communications via email</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand hover:bg-brand-600"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Registering...' : 'Register for Challenge'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
