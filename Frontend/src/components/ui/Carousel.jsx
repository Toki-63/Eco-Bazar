import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// Generic slider: arrows, dots, autoplay (paused on hover/focus), swipe.
export default function Carousel({ slides, interval = 6000, label = 'Carousel' }) {
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false); const x0 = useRef(null);
  const go = (n) => setI((n + slides.length) % slides.length);
  useEffect(() => { if (paused) return; const t = setInterval(() => setI((v) => (v + 1) % slides.length), interval); return () => clearInterval(t); }, [paused, slides.length, interval]);
  return (
    <section aria-roledescription="carousel" aria-label={label} className="relative overflow-hidden rounded-xl"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); }}>
      <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, n) => <div key={n} className="w-full shrink-0" role="group" aria-label={`${n + 1} of ${slides.length}`} aria-hidden={n !== i}>{s}</div>)}
      </div>
      {['prev', 'next'].map((d) => (
        <button key={d} onClick={() => go(i + (d === 'next' ? 1 : -1))} aria-label={d === 'next' ? 'Next slide' : 'Previous slide'}
          className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-gray-700 shadow hover:bg-primary hover:text-white md:grid ${d === 'next' ? 'right-4' : 'left-4'}`}>
          {d === 'next' ? <ChevronRight /> : <ChevronLeft />}
        </button>
      ))}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, n) => <button key={n} onClick={() => setI(n)} aria-label={`Go to slide ${n + 1}`} aria-current={n === i} className={`h-2.5 rounded-full transition-all ${n === i ? 'w-6 bg-primary' : 'w-2.5 bg-white/80'}`} />)}
      </div>
    </section>
  );
}
