import { Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tilt3D } from '@/components/ui/Tilt3D';
import type { Testimonial } from '@/types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const ordered = [...testimonials].sort((a, b) => a.displayOrder - b.displayOrder);
  const hasPlaceholders = ordered.some((item) => item.isPlaceholder);

  return (
    <section
      aria-label="Customer Testimonials"
      className="border-t border-gold-hairline bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Reflections"
          title="Customer Testimonials"
          subtitle="Stories of heirloom craftsmanship, tailored sleeve proportions, and personalized Maggam details."
        />

        {hasPlaceholders ? (
          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-hairline bg-ivory-surface px-4 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
              Placeholder Testimonials — Real Client Reviews Pending
            </span>
          </div>
        ) : null}

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ordered.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.08, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Tilt3D maxTilt={4} className="h-full">
                <figure className="flex h-full flex-col justify-between rounded-md border border-gold/25 bg-ivory p-6 shadow-luxury transition-[border-color,box-shadow] duration-200 hover:border-gold/60 hover:shadow-luxury-hover">
              <div>
                <Quote className="h-6 w-6 text-gold" aria-hidden="true" />
                <blockquote className="mt-4 font-serif text-lg italic leading-relaxed text-ink">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-gold-hairline pt-4">
                <p className="text-sm font-semibold text-maroon">
                  {testimonial.customerName}
                </p>
                {testimonial.occasionOrCity ? (
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {testimonial.occasionOrCity}
                  </p>
                ) : null}
              </figcaption>
                </figure>
              </Tilt3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
