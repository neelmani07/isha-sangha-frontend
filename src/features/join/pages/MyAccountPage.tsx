import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Eye, EyeOff, PenLine, Plus, Trash2, XCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ApiError } from '../../../api/apiClient';
import { symbolFor } from '../../../components/maps/mapSymbols';
import { authApi } from '../../auth/api/authApi';
import { useAuth } from '../../auth/context/AuthContext';
import { joinApi, type ListingKind, type ListingStatus, type MyListing } from '../api/joinApi';
import { JoinLayout } from '../components/JoinLayout';

const kindMeta: Record<
  ListingKind,
  { label: string; color: string; publicHref: (l: MyListing) => string; editHref: (l: MyListing) => string }
> = {
  TEACHER: { label: 'Teacher', color: symbolFor('TEACHER').color, publicHref: (l) => `/teacher/${l.slug}`, editHref: (l) => `/join/teacher/${l.id}` },
  CENTER: { label: 'Place', color: symbolFor('CITY_CENTER').color, publicHref: (l) => `/center/${l.slug}`, editHref: (l) => `/join/center/${l.id}` },
  INITIATIVE: { label: 'Initiative', color: '#0b4a63', publicHref: (l) => `/initiatives/${l.slug}`, editHref: (l) => `/join/initiative/${l.id}` },
  STORY: { label: 'Story', color: '#5e2614', publicHref: (l) => `/stories/${l.slug}`, editHref: (l) => `/stories/share/${l.id}` },
  PRODUCT: { label: 'Shop item', color: '#b8862b', publicHref: (l) => `/shop/${l.slug}`, editHref: (l) => `/shop/sell/${l.id}` },
  CITY: { label: 'City', color: '#28231e', publicHref: () => '/', editHref: () => '/me' },
  RESOURCE: { label: 'Resource link', color: '#b8862b', publicHref: () => '/resources', editHref: (l) => `/resources/suggest/${l.id}` },
};

const statusStyle: Record<ListingStatus, { label: string; className: string; icon: typeof Clock }> = {
  PENDING: { label: 'Waiting for review', className: 'bg-gold-light text-maroon', icon: Clock },
  APPROVED: { label: 'Live on the map', className: 'bg-leaf/10 text-leaf', icon: CheckCircle2 },
  REJECTED: { label: 'Needs changes', className: 'bg-saffron-light text-ember', icon: XCircle },
};

export function MyAccountPage() {
  const { user } = useAuth();
  const meditator = useQuery({
    queryKey: ['my-meditator'],
    queryFn: async () => {
      try {
        return await joinApi.myMeditator();
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
      }
    },
    enabled: Boolean(user),
  });
  const listings = useQuery({ queryKey: ['my-listings'], queryFn: joinApi.myListings, enabled: Boolean(user) });

  return (
    <JoinLayout title="Your profile" subtitle="and what you've added" back={null} intro={user ? `Signed in as ${user.email}` : undefined}>
      <div className="grid gap-8">
        <section>
          <h2 className="font-display text-2xl">Meditator profile</h2>
          {meditator.data ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-white p-5 shadow-card">
              <div>
                <p className="font-display text-xl">{meditator.data.displayName}</p>
                <p className="mt-1 text-sm text-muted">
                  {meditator.data.cityName}
                  {meditator.data.practices.length > 0 && ` · ${meditator.data.practices.join(', ')}`}
                </p>
                <p className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold ${meditator.data.visible ? 'text-leaf' : 'text-muted'}`}>
                  {meditator.data.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                  {meditator.data.visible ? 'Visible on the map' : 'Hidden from others'}
                </p>
              </div>
              <Link to="/join/meditator" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-semibold hover:border-saffron/40">
                <PenLine size={15} /> Edit
              </Link>
            </div>
          ) : (
            !meditator.isLoading && (
              <Link
                to="/join/meditator"
                className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-dashed border-border bg-white p-5 text-muted hover:border-saffron/40 hover:text-ink"
              >
                <span>You're not on the map yet. Add yourself as a meditator.</span>
                <ArrowRight size={18} />
              </Link>
            )
          )}
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl">What you've submitted</h2>
            <Link to="/join" className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-dark hover:text-saffron">
              <Plus size={16} /> Add another
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {listings.data?.length === 0 && <p className="text-sm text-muted">Nothing yet.</p>}
            {listings.data?.map((listing) => <ListingRow key={`${listing.kind}-${listing.id}`} listing={listing} />)}
          </div>
        </section>

        {user && <DeleteAccountSection />}
      </div>
    </JoinLayout>
  );
}

function ListingRow({ listing }: { listing: MyListing }) {
  const status = statusStyle[listing.status];
  const meta = kindMeta[listing.kind];

  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: meta.color }}>
            {meta.label}
          </p>
          <p className="mt-1 font-display text-xl">{listing.name}</p>
          {listing.cityName && <p className="text-sm text-muted">{listing.cityName}</p>}
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold ${status.className}`}>
          <status.icon size={14} /> {status.label}
        </span>
      </div>
      {listing.status === 'REJECTED' && listing.rejectionReason && (
        <p className="mt-3 rounded-md bg-saffron-light/60 px-3 py-2 text-sm text-ink/80">Reviewer's note: “{listing.rejectionReason}”</p>
      )}
      <div className="mt-4 flex gap-4 text-sm font-semibold">
        {listing.status === 'APPROVED' ? (
          <Link to={meta.publicHref(listing)} className="text-saffron-dark hover:text-saffron">View public page</Link>
        ) : (
          <Link to={meta.editHref(listing)} className="text-saffron-dark hover:text-saffron">
            {listing.status === 'REJECTED' ? 'Fix and resubmit' : 'Edit while waiting'}
          </Link>
        )}
      </div>
    </div>
  );
}

/** Lets a member delete their account and everything they added, as the Privacy Policy promises. */
function DeleteAccountSection() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function deleteAccount() {
    setBusy(true);
    setError(null);
    try {
      await authApi.deleteAccount();
      signOut();
      queryClient.clear();
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your account could not be deleted. Please try again.');
      setBusy(false);
    }
  }

  return (
    <section className="border-t border-border pt-8">
      <h2 className="font-display text-2xl">Delete your account</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        This removes your account, your meditator profile, everything you have submitted (centres, teachers, initiatives,
        stories, resources and shop items, with their photos and proof documents) and your likes and support. It cannot be
        undone. Cities you added stay on the map. See the{' '}
        <Link to="/privacy" className="font-semibold text-saffron-dark hover:text-saffron">Privacy Policy</Link>.
      </p>
      {confirming ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-ember/30 bg-saffron-light/60 p-4">
          <p className="text-sm font-semibold text-ember">Delete your account and everything you added?</p>
          <button
            type="button"
            onClick={() => void deleteAccount()}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-md bg-ember px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            <Trash2 size={15} /> {busy ? 'Deleting…' : 'Yes, delete everything'}
          </button>
          <button type="button" onClick={() => setConfirming(false)} disabled={busy} className="text-sm font-semibold text-muted hover:text-ink">
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-ember/40 px-4 py-2 text-sm font-semibold text-ember hover:bg-saffron-light/60"
        >
          <Trash2 size={15} /> Delete my account
        </button>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-ember">{error}</p>}
    </section>
  );
}
