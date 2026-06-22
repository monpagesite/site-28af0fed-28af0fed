import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

export default function TestimonialsSection() {
  const { testimonials } = siteContent;
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;

    if (!row1 || !row2) return;

    const animateMarquee = (element: HTMLElement, direction: 'left' | 'right') => {
      const scrollWidth = element.scrollWidth;
      const clientWidth = element.clientWidth;
      let position = direction === 'left' ? 0 : -(scrollWidth - clientWidth);

      const animate = () => {
        if (direction === 'left') {
          position -= 0.5;
          if (Math.abs(position) >= scrollWidth / 2) {
            position = 0;
          }
        } else {
          position += 0.5;
          if (position >= 0) {
            position = -(scrollWidth - clientWidth);
          }
        }
        element.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(animate);
      };

      animate();
    };

    animateMarquee(row1, 'left');
    animateMarquee(row2, 'right');
  }, []);

  const firstHalf = testimonials.reviews.slice(0, 3);
  const secondHalf = testimonials.reviews.slice(3);

  return (
    <section id="testimonials" className="py-16 md:py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-16">
        {/* Section Header */}
        <div className="text-center" data-reveal>
          <p className="text-primary text-sm uppercase tracking-wider mb-4 font-medium">
            {testimonials.overline}
          </p>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text">
            {testimonials.heading}
          </h2>
        </div>
      </div>

      {/* Marquee Row 1 */}
      <div className="mb-6 overflow-hidden">
        <div ref={row1Ref} className="flex space-x-6" style={{ width: 'fit-content' }}>
          {[...firstHalf, ...firstHalf].map((review, index) => (
            <TestimonialCard key={`row1-${index}`} review={review} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 */}
      <div className="overflow-hidden">
        <div ref={row2Ref} className="flex space-x-6" style={{ width: 'fit-content' }}>
          {[...secondHalf, ...secondHalf].map((review, index) => (
            <TestimonialCard key={`row2-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ review }: { review: (typeof siteContent.testimonials.reviews)[0] }) {
  return (
    <div className="bg-white rounded-3xl p-8 border-2 border-border w-[400px] flex-shrink-0">
      {/* Stars */}
      <div className="flex space-x-1 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} size={18} className="fill-accent text-accent" />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-text-muted text-base leading-relaxed mb-6">"{review.text}"</p>

      {/* Author */}
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
          <span className="text-primary font-heading font-semibold text-lg">
            {review.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-text">{review.name}</p>
          <p className="text-sm text-text-muted">{review.role}</p>
        </div>
      </div>
    </div>
  );
}
