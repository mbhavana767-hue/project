import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground, SectionHeading } from '@/components/decor';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { fetchApprovedReviews, getInitials, getRatingOutOfTen, type Review } from '@/lib/reviews';
import { SITE, waEnquiryLink } from '@/data/site';

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`Rated ${rating} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={18}
          className={
            index < rating ? 'fill-gold-400 text-gold-400 drop-shadow-[0_0_6px_rgba(212,175,94,0.6)]' : 'text-ivory/20'
          }
        />
      ))}
    </div>
  );
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchApprovedReviews()
      .then((data) => {
        if (!active) return;
        setReviews(data);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setFailed(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const rating = useMemo(() => getRatingOutOfTen(reviews), [reviews]);

  return (
    <>
      <Seo
        title="Client Reviews | Psychic Veera"
        description="Read genuine, approved experiences shared by clients of Psychic Veera."
        path="/reviews"
      />

      <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
        <CosmicBackground />
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl">
            What Our Clients Say <span className="gold-text">About Us</span>
          </h1>
          <p className="mt-5 text-sm uppercase tracking-[0.3em] text-gold-400/90">
            Real Experiences. Genuine Feedback. Personal Connections.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="font-serif text-2xl text-gold-400">✦</span>
          </div>

          <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-gold-600/30 bg-white/5 p-8 backdrop-blur-md">
            {loading ? (
              <p className="font-serif text-2xl text-champagne">Loading approved reviews</p>
            ) : rating !== null ? (
              <>
                <div className="flex gap-1.5">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={30}
                      className={
                        index < Math.round(rating / 2)
                          ? 'fill-gold-400 text-gold-400 drop-shadow-[0_0_10px_rgba(212,175,94,0.7)]'
                          : 'text-ivory/20'
                      }
                    />
                  ))}
                </div>
                <p className="font-serif text-4xl font-semibold gold-text">{rating.toFixed(1)} / 10</p>
                <p className="text-sm text-ivory/60">
                  {reviews.length} approved {reviews.length === 1 ? 'review' : 'reviews'}
                </p>
              </>
            ) : (
              <>
                <p className="font-serif text-4xl font-semibold gold-text">— / 10</p>
                <p className="text-sm text-ivory/60">0 approved reviews</p>
              </>
            )}
          </div>

          <div className="mt-14">
            {failed ? (
              <p className="mx-auto max-w-md rounded-xl border border-gold-600/30 bg-white/5 p-5 text-sm text-ivory/65">
                Reviews are unavailable right now.
              </p>
            ) : !loading && reviews.length === 0 ? (
              <p className="font-serif text-2xl text-champagne">No approved reviews yet.</p>
            ) : (
              <div className="grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-2xl border border-gold-600/30 bg-white/5 p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400/60 hover:shadow-[0_0_32px_rgba(212,175,94,0.25)]"
                  >
                    <StarRow rating={review.rating} />
                    <p className="mt-4 text-sm leading-relaxed text-ivory/75">&quot;{review.content}&quot;</p>
                    <div className="mt-5 flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/10 font-serif text-lg text-gold-400 blur-[0.3px]"
                        aria-hidden="true"
                      >
                        {getInitials(review.display_name)}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-ivory">{review.display_name}</p>
                        {review.review_date && (
                          <p className="text-xs text-ivory/45">
                            {new Date(review.review_date).toLocaleDateString('en-GB', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading kicker="Prefer to Talk First?" title="Enquire Directly" />
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              <WhatsAppIcon size={18} /> WhatsApp Us
            </a>
            <a href={SITE.telUrl} className="btn-outline-gold w-full sm:w-auto">
              {SITE.phoneDisplay} <ArrowRight size={18} />
            </a>
            <Link to="/contact" className="btn-outline-gold w-full sm:w-auto">
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
