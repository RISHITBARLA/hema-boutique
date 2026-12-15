import { Layers, Scissors } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tilt3D } from '@/components/ui/Tilt3D';

const BESPOKE_OPTIONS = [
  {
    number: 'Option 01',
    title: 'Provide Your Own Raw Material',
    description:
      'Send or bring us your saree blouse piece or fabric, and our master artisans will handcraft your selected Maggam or Aari design onto it.',
    highlights: [
      'Ideal when matching an existing Kanjeevaram or bridal saree border',
      'Thread, zari, and bead colors matched directly to your fabric',
    ],
    icon: Scissors,
  },
  {
    number: 'Option 02',
    title: 'Fabric Arranged By Us',
    description:
      'HEMA BOUTIQUE sources premium silk, raw silk, velvet, or organza fabric matched to your palette and delivers the complete handcrafted piece.',
    highlights: [
      'Curated dye-matched base silk and lining arranged in-house',
      'Seamless end-to-end delivery ready for tailoring or gifting',
    ],
    icon: Layers,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-36 border-t border-gold-hairline bg-ivory py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Two Flexible Ways to Order"
          title="How It Works — Two Bespoke Options"
          subtitle="Every HEMA BOUTIQUE piece is crafted to order. Choose whether to supply your own fabric or let our atelier source the finest base material for you."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BESPOKE_OPTIONS.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Tilt3D maxTilt={4} className="h-full">
                  <div className="flex h-full flex-col rounded-md border border-gold/25 bg-white p-6 shadow-luxury transition-[border-color,box-shadow] duration-200 hover:border-gold/60 hover:shadow-luxury-hover sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-ivory-surface text-maroon">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {option.number}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                      {option.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {option.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-gold-hairline pt-4 text-xs text-ink sm:text-sm">
                  {option.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                  </div>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
