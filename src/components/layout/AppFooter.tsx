import { Link } from 'react-router-dom';
import { photoCredits } from '../../content/sitePhotos';
import { useSiteConfig } from '../../features/site/useSiteConfig';
import { IshaWorldLogo, SiteWordmark } from '../brand/IshaWorldLogo';
import { Ornament } from '../brand/Ornament';

const columns = [
  {
    title: 'Explore',
    links: [
      { to: '/', label: 'The globe' },
      { to: '/nearby', label: 'Near me' },
      { to: '/teachers', label: 'Hatha yoga teachers' },
      { to: '/centers', label: 'Centres' },
    ],
  },
  {
    title: 'Community',
    links: [
      { to: '/stories', label: 'Stories' },
      { to: '/initiatives', label: 'Initiatives' },
      { to: '/resources', label: 'Resources' },
      { to: '/shop', label: "Volunteers' Shop" },
      { to: '/join', label: 'Join the map' },
      { to: '/donate', label: 'Donate' },
      { to: '/feedback', label: 'Feedback' },
    ],
  },
];

export function AppFooter() {
  const site = useSiteConfig();

  return (
    <footer className="bg-ink text-cream/75">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <IshaWorldLogo size="lg" />
              <SiteWordmark name={site.name} tone="light" size="lg" />
            </div>
            <p className="mt-4 font-display text-lg italic text-gold-light/80">{site.tagline}</p>
            <Ornament tone="light" className="mt-6 opacity-60" />
          </div>
          {columns.map((column) => (
            <nav key={column.title} className="grid content-start gap-2.5 text-sm" aria-label={column.title}>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">{column.title}</p>
              {column.links.map((link) => (
                <Link key={link.to} className="transition hover:text-cream" to={link.to}>
                  {link.label}
                </Link>
              ))}
              {column.title === 'Community' && site.contactEmail && (
                <a className="transition hover:text-cream" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              )}
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-t border-cream/10 pt-6">
          <p className="max-w-3xl text-xs leading-5 text-cream/50">{site.disclaimer}</p>
          <nav className="flex gap-5 text-xs text-cream/60" aria-label="Legal">
            <Link className="hover:text-cream" to="/disclaimer">Disclaimer</Link>
            <Link className="hover:text-cream" to="/terms">Terms of Use</Link>
            <Link className="hover:text-cream" to="/privacy">Privacy Policy</Link>
          </nav>
        </div>
        {photoCredits.length > 0 && (
          <p className="mt-3 text-[11px] leading-5 text-cream/40">
            Photos via Wikimedia Commons:{' '}
            {photoCredits.map((credit, index) => (
              <span key={credit.source}>
                {index > 0 && ' · '}
                <a href={credit.source} target="_blank" rel="noreferrer" className="hover:text-cream/70">
                  {credit.alt}
                </a>{' '}
                by {credit.author} ({credit.license})
              </span>
            ))}
          </p>
        )}
      </div>
    </footer>
  );
}
