import { Star } from 'lucide-react';
export default function Stars({ value = 0, size = 14 }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={size} className={n <= value ? 'fill-warning text-warning' : 'text-gray-200'} />)}
    </span>
  );
}
