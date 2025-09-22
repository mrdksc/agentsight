'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Home, Search, Microscope, Trophy, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <Card>
          <CardContent className="p-8">
            <div className="text-6xl font-bold text-brand mb-4">404</div>
            <h1 className="text-3xl font-bold text-fg mb-4">Page Not Found</h1>
            <p className="text-muted-foreground mb-8">
              Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or doesn't exist.
            </p>

            <div className="space-y-4">
              <Button asChild className="bg-brand hover:bg-brand-600">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </Link>
              </Button>
              
              <Button variant="outline" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            </div>

            <div className="mt-12">
              <h2 className="text-xl font-semibold text-fg mb-6">Popular Pages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link href="/pathology-analyzer">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <Microscope className="h-8 w-8 text-brand mx-auto mb-2" />
                      <CardTitle className="text-lg">Pathology Analyzer</CardTitle>
                      <CardDescription>AI-powered image analysis</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/trial-matcher">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <Search className="h-8 w-8 text-brand mx-auto mb-2" />
                      <CardTitle className="text-lg">Trial Matcher</CardTitle>
                      <CardDescription>Find clinical trials</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/challenges">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <Trophy className="h-8 w-8 text-brand mx-auto mb-2" />
                      <CardTitle className="text-lg">Challenges</CardTitle>
                      <CardDescription>Research competitions</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/contact">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <Home className="h-8 w-8 text-brand mx-auto mb-2" />
                      <CardTitle className="text-lg">Contact</CardTitle>
                      <CardDescription>Get in touch</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
