import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { fetchApprovedReviews, getInitials, getRatingOutOfTen, type Review } from '@/lib/reviews';

const bubblePositions = [
  { left: '8%', top: '28%' },
  { left: '22%', top: '8%' },
  { left: '72%', top: '7%' },
  { left: '88%', top: '30%' },
  { left: '73%', top: '70%' },
  { left: '20%', top: '72%' },
];

export function ReviewShowcase() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchApprovedReviews()
      .then((data) => {
        if (active) setReviews(data);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const rating = getRatingOutOfTen(reviews);

  return (
    <section className="relative overflow-hidden py-20 sm:py-24" aria-labelledby="review-showcase-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_50%,rgba(184,146,63,0.12),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-gold-500">Approved client voices</span>
          <h2 id="review-showcase-heading" className="mt-4 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            Moments of Clarity
          </h2>
          <p className="mt-4 leading-relaxed text-ivory/70">
            Genuine approved reviews from people who have connected with Psychic Veera.
          </p>
        </div>

        <div className="relative mx-auto mt-12 h-[300px] max-w-3xl sm:h-[340px]">
          <div className="absolute left-1/2 top-1/2 z-10 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold-400/80 bg-midnight-950/90 text-center shadow-[0_0_45px_rgba(212,175,94,0.28),inset_0_0_30px_rgba(212,175,94,0.1)] backdrop-blur-md sm:h-48 sm:w-48">
            <Star size={18} className="fill-gold-400 text-gold-400" />
            <p className="mt-2 font-serif text-4xl font-semibold gold-text">
              {rating === null ? '—' : rating.toFixed(1)}
              <span className="text-lg">/10</span>
            </p>
            <p className="mt-1 max-w-[120px] text-[10px] uppercase tracking-[0.16em] text-ivory/60">
              {failed ? 'Reviews unavailable' : `${reviews.length} approved ${reviews.length === 1 ? 'review' : 'reviews'}`}
            </p>
          </div>

          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-500/15 sm:h-72 sm:w-72" aria-hidden="true" />
          <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-500/10 sm:h-[360px] sm:w-[360px]" aria-hidden="true" />

          {reviews.slice(0, bubblePositions.length).map((review, index) => (
            <div
              key={review.id}
              className="absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 animate-floaty items-center justify-center rounded-full border-2 border-gold-400/80 bg-gradient-to-br from-royal-700 to-midnight-900 text-sm font-medium text-gold-200 shadow-[0_0_22px_rgba(212,175,94,0.28)] blur-[0.2px] sm:h-16 sm:w-16"
              style={{ ...bubblePositions[index], animationDelay: `${index * 0.35}s` }}
              title={review.display_name}
              aria-label={`Approved review from ${review.display_name}`}
            >
              {getInitials(review.display_name)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
