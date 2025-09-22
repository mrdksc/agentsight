'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Nav() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-fg">AgenSight</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/pathology-analyzer">
              <Button variant="ghost">Pathology Analyzer</Button>
            </Link>
            <Link href="/trial-matcher">
              <Button variant="ghost">Trial Matcher</Button>
            </Link>
            <Link href="/challenges">
              <Button variant="ghost">Challenges</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Contact</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
