import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-muted text-fg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">AgenSight</h3>
            <p className="text-sm text-muted-foreground">
              AI-powered pathology analysis and clinical trial matching for precision medicine.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pathology-analyzer" className="hover:text-brand">Pathology Analyzer</Link></li>
              <li><Link href="/trial-matcher" className="hover:text-brand">Trial Matcher</Link></li>
              <li><Link href="/challenges" className="hover:text-brand">Challenges</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/legal/terms" className="hover:text-brand">Terms of Service</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-brand">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-brand">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-muted-foreground/20 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 AgenSight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
