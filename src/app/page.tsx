import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Microscope, Search, Trophy, ArrowRight } from 'lucide-react';
import HeroEye from '@/components/HeroEye';

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <HeroEye />
          <h1 className="text-4xl md:text-6xl font-bold text-fg mb-6">
            AgenSight
          </h1>
          <p className="text-xl text-muted mb-8 max-w-3xl mx-auto">
            AI-powered pathology analysis and clinical trial matching for precision medicine.
            Accelerate research and improve patient outcomes with cutting-edge technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pathology-analyzer">
              <Button size="lg" className="bg-brand hover:bg-brand-600">
                <Microscope className="mr-2 h-5 w-5" />
                Analyze Pathology Images
              </Button>
            </Link>
            <Link href="/trial-matcher">
              <Button size="lg" variant="outline" className="border-brand text-brand hover:bg-brand hover:text-white">
                <Search className="mr-2 h-5 w-5" />
                Find Clinical Trials
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-fg mb-12">
            Powerful Tools for Precision Medicine
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-brand/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Microscope className="h-12 w-12 text-brand mb-4" />
                <CardTitle>Pathology Analyzer</CardTitle>
                <CardDescription>
                  Upload pathology images for AI-powered analysis including cancer detection,
                  biomarker identification, and treatment response prediction.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/pathology-analyzer">
                  <Button className="w-full">
                    Try Analyzer
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-brand/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Search className="h-12 w-12 text-brand mb-4" />
                <CardTitle>Trial Matcher</CardTitle>
                <CardDescription>
                  Find relevant clinical trials based on patient characteristics,
                  biomarkers, and medical conditions using our intelligent matching system.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/trial-matcher">
                  <Button className="w-full">
                    Find Trials
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-brand/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Trophy className="h-12 w-12 text-brand mb-4" />
                <CardTitle>Challenges</CardTitle>
                <CardDescription>
                  Participate in research challenges and hackathons to advance
                  the field of AI in healthcare and win prizes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/challenges">
                  <Button className="w-full">
                    View Challenges
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-fg mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted mb-8">
            Join researchers and clinicians worldwide in advancing precision medicine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pathology-analyzer">
              <Button size="lg" className="bg-brand hover:bg-brand-600">
                Start Analysis
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-brand text-brand hover:bg-brand hover:text-white">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
