'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { X, ExternalLink } from 'lucide-react';

interface SmartLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

// Registry of valid internal routes
const ROUTE_REGISTRY = new Set([
  '/',
  '/pathology-analyzer',
  '/trial-matcher',
  '/challenges',
  '/challenges/pathology-qa-2025',
  '/challenges/pathology-qa-2025/datasets',
  '/challenges/pathology-qa-2025/rules',
  '/challenges/pathology-qa-2025/leaderboard',
  '/challenges/pathology-qa-2025/register',
  '/challenges/pathology-qa-2025/submit',
  '/legal/terms',
  '/legal/privacy',
  '/contact'
]);

export default function SmartLink({ href, children, className, ariaLabel }: SmartLinkProps) {
  const [showModal, setShowModal] = useState(false);

  // Check if it's an external link
  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
  
  // Check if it's a valid internal route
  const isValidInternalRoute = !isExternal && ROUTE_REGISTRY.has(href);

  // Handle invalid internal routes
  const handleInvalidRoute = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={ariaLabel}
      >
        {children}
        <ExternalLink className="inline h-3 w-3 ml-1" />
      </a>
    );
  }

  if (!isValidInternalRoute) {
    return (
      <>
        <button
          onClick={handleInvalidRoute}
          className={className}
          aria-label={ariaLabel}
        >
          {children}
        </button>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-md w-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Coming Soon</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowModal(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription>
                  This page is not yet available, but we're working on it!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  The page you're looking for ({href}) is currently under development.
                  In the meantime, you can:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Explore our existing features</li>
                  <li>• Contact us with questions</li>
                  <li>• Check back later for updates</li>
                </ul>
                <div className="flex space-x-2">
                  <Button asChild className="flex-1">
                    <Link href="/contact?ref=missing-${encodeURIComponent(href)}">
                      Contact Us
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowModal(false)}
                    className="flex-1"
                  >
                    Close
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </>
    );
  }

  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
