import { Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200 bg-neutral-50" role="contentinfo">
      <div className="container-airbnb py-8">
        {/* Footer navigation grid */}
        <nav
          className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-8"
          aria-label="Footer Navigation"
        >
          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-2 tracking-tight">
              Support
            </h3>
            <ul className="space-y-1 text-sm text-neutral-700 font-normal">
              <li><a href="#" className="link-interactive motion-reduce:transition-none">Help Center</a></li>
              <li><a href="#" className="link-interactive motion-reduce:transition-none">AirCover</a></li>
              <li><a href="#" className="link-interactive motion-reduce:transition-none">Anti-discrimination</a></li>
              <li><a href="#" className="link-interactive motion-reduce:transition-none">Disability support</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-2 tracking-tight">
              Community
            </h3>
            <ul className="space-y-1 text-sm text-neutral-700 font-normal">
              <li><a href="#" className="link-interactive">Airbnb.org</a></li>
              <li><a href="#" className="link-interactive">Host Community Center</a></li>
              <li><a href="#" className="link-interactive">Travel Credit</a></li>
              <li><a href="#" className="link-interactive">Accessibility</a></li>
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-2 tracking-tight">
              Hosting
            </h3>
            <ul className="space-y-1 text-sm text-neutral-700 font-normal">
              <li><a href="#" className="link-interactive">Airbnb your home</a></li>
              <li><a href="#" className="link-interactive">AirCover for Hosts</a></li>
              <li><a href="#" className="link-interactive">Hosting resources</a></li>
              <li><a href="#" className="link-interactive">Community forum</a></li>
            </ul>
          </div>

          {/* Airbnb */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 mb-2 tracking-tight">
              Airbnb
            </h3>
            <ul className="space-y-1 text-sm text-neutral-700 font-normal">
              <li><a href="#" className="link-interactive">Newsroom</a></li>
              <li><a href="#" className="link-interactive">New features</a></li>
              <li><a href="#" className="link-interactive">Careers</a></li>
              <li><a href="#" className="link-interactive">Investors</a></li>
            </ul>
          </div>
        </nav>

        {/* Divider */}
        <hr className="border-neutral-200 mb-4" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-neutral-700 font-normal">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 justify-center md:justify-start">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="text-neutral-500">·</span>
            <a href="#" className="link-interactive">Terms</a>
            <span className="text-neutral-500">·</span>
            <a href="#" className="link-interactive">Sitemap</a>
            <span className="text-neutral-500">·</span>
            <a href="#" className="link-interactive">Privacy</a>
          </div>
          <div className="flex items-center gap-4 mt-3 md:mt-0">
            <button
              type="button"
              className="flex items-center gap-2 link-interactive"
              aria-label="Choose English language"
            >
              <Globe className="h-4 w-4" /> English (US)
            </button>
            <button
              type="button"
              className="link-interactive"
              aria-label="Choose USD currency"
            >
              $ USD
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
