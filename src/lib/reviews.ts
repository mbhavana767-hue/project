import { getSupabase } from '@/lib/supabase';

export interface Review {
  id: string;
  display_name: string;
  rating: number;
  content: string;
  review_date: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isReview(value: unknown): value is Review {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === 'string' &&
    typeof value.display_name === 'string' &&
    typeof value.rating === 'number' &&
    value.rating >= 1 &&
    value.rating <= 5 &&
    typeof value.content === 'string' &&
    (typeof value.review_date === 'string' || value.review_date === null)
  );
}

export async function fetchApprovedReviews(limit = 15): Promise<Review[]> {
  const { data, error } = await getSupabase()
    .from('site_reviews')
    .select('id, display_name, rating, content, review_date')
    .eq('is_approved', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;

  return (data ?? []).filter(isReview).slice(0, limit);
}

export function getRatingOutOfTen(reviews: Review[]): number | null {
  if (reviews.length === 0) return null;
  return (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length) * 2;
}

export function getInitials(name: string): string {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  return initials || 'C';
}
