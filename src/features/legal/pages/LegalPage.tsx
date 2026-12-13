import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../../../components/layout/PageLayout';
import { legalDetails, legalDocs, type LegalBlock, type LegalDoc } from '../../../content/legal';
import { useSiteConfig } from '../../site/useSiteConfig';


/** One of the three legal pages: /disclaimer, /terms or /privacy. */
export function LegalPage({ doc }: { doc: LegalDoc['slug'] }) {
  const site = useSiteConfig();
  const page = legalDocs[doc];
  // Every detail has a fallback, so the pages read properly before the optional details are filled in.
  const team = `the ${site.name} volunteer team`;
  const contactEmail = site.contactEmail || 'the email address in the site footer';
  const values: Record<string, string> = {
    site: site.name,
    operator: site.organization.legalName || legalDetails.operatorName || team,
    contactEmail,
    grievanceName: legalDetails.grievanceOfficer.name || `The ${site.name} volunteer team`,
    grievanceEmail: legalDetails.grievanceOfficer.email || contactEmail,
    grievanceAddress: legalDetails.grievanceOfficer.address || site.organization.address,
    courts: legalDetails.courts ? `Courts at ${legalDetails.courts}` : 'Competent courts in India',
    proofKeepDays: String(legalDetails.proofKeepDays),
  };
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
  // A list line whose detail is blank (such as "Address: ") is left out.
  const blocks = page.blocks.map((block) =>
    typeof block === 'object' && 'list' in block
      ? { list: block.list.filter((item) => !fill(item).endsWith(': ')) }
      : block,
  );

  return (
    <PageLayout title={page.title} description={page.description} breadcrumbs={[{ label: 'Home', to: '/' }, { label: page.title }]}>
      <article className="max-w-3xl space-y-4 text-[15px] leading-7 text-ink/85">
        {legalDetails.underReview && (
          <p className="rounded-md border border-gold/40 bg-saffron-light/50 px-4 py-3 text-sm text-ink/80">
            This page may be updated as the site grows. We will post any change here.
          </p>
        )}
        {legalDetails.lastUpdated && <p className="text-sm text-muted">Last updated: {legalDetails.lastUpdated}</p>}
        {blocks.map((block, index) => (
          <Block key={index} block={block} fill={fill} />
        ))}
        <nav className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm font-semibold" aria-label="Legal pages">
          {Object.values(legalDocs)
            .filter((other) => other.slug !== doc)
            .map((other) => (
              <Link key={other.slug} to={`/${other.slug}`} className="text-saffron-dark hover:text-saffron">
                {other.title}
              </Link>
            ))}
        </nav>
      </article>
    </PageLayout>
  );
}

function Block({ block, fill }: { block: LegalBlock; fill: (text: string) => string }) {
  if (typeof block === 'string') return <p>{rich(fill(block))}</p>;
  if ('h' in block) return <h2 className="pt-4 font-display text-2xl text-ink">{fill(block.h)}</h2>;
  if ('list' in block) {
    return (
      <ul className="list-disc space-y-1.5 pl-6">
        {block.list.map((item, index) => (
          <li key={index}>{rich(fill(item))}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-white">
      <table className="w-full text-left text-sm leading-6">
        <thead className="bg-sand/60 text-xs uppercase tracking-[0.12em] text-muted">
          <tr>
            {block.table.head.map((cell) => (
              <th key={cell} className="px-3 py-2 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row, index) => (
            <tr key={index} className="border-t border-border align-top">
              {row.map((cell, col) => (
                <td key={col} className="px-3 py-2">
                  {fill(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Turns **bold** runs into <strong>. */
function rich(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? <strong key={index} className="text-ink">{part}</strong> : <Fragment key={index}>{part}</Fragment>,
  );
}
