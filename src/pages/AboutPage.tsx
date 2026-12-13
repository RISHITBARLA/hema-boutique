import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaqAccordion, type FaqItem } from '@/components/about/FaqAccordion';
import {
  StructuredData,
  buildLocalBusinessSchema,
} from '@/components/common/StructuredData';
import { PageTransition } from '@/components/common/PageTransition';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import {
  getCustomDesignWhatsAppHref,
  getHeaderWhatsAppHref,
  sanitizeWhatsAppNumber,
  trackWhatsAppClick,
} from '@/lib/whatsapp';

const SPECIALITIES = [
  {
    title: 'Traditional Maggam Work',
    eyebrow: 'Zardozi & Stone Craft',
    description:
      'Authentic hand-hooked Maggam needlework combining antique gold dabka, kasab, pearl clusters, cutdana, and hand-set kundan borders mounted on wooden embroidery frames.',
    highlights: [
      'Fine zardozi, French knots, and elevated bead textures',
      'Custom-matched gold & antique metallic finishes for silk sarees',
    ],
  },
  {
    title: 'Aari Embroidery',
    eyebrow: 'Fluid Silk Threadwork',
    description:
      'Graceful chain-stitch Aari craftsmanship featuring lotus, peacock, floral vine, and temple motifs stitched in vibrant Resham silk threads and delicate zari accents.',
    highlights: [
      'Lightweight yet richly detailed for festive and reception wear',
      'Clean reverse finishing for lasting comfort on silk & organza',
    ],
  },
  {
    title: 'Bridal Blouse Couture',
    eyebrow: 'Bespoke Wedding Ensembles',
    description:
      'Made-to-order bridal and muhurtham blouses sculpted to complement your wedding saree border, palette, and jewelry proportions from neck depth to elbow cuffs.',
    highlights: [
      'Custom neckline profiles: boat, sweetheart, deep U, & temple',
      'Personalized motifs, bridal sleeves, and tassel detailing',
    ],
  },
];

const ORDER_STEPS = [
  {
    step: 'Step 01',
    title: 'Browse or Share Your Reference',
    description:
      'Pick any signature Design ID (such as HB-001) from our catalogue or send your own saree photo and custom embroidery inspiration via WhatsApp.',
  },
  {
    step: 'Step 02',
    title: 'Confirm Price, Fabric & Fit on WhatsApp',
    description:
      'Choose whether to provide your own fabric or have HEMA BOUTIQUE arrange it, finalize thread colors and neck/sleeve preferences, and confirm your bespoke quote.',
  },
  {
    step: 'Step 03',
    title: 'Handcrafted Delivery',
    description:
      'Our artisans craft your embroidery stitch by stitch with quality inspection before delivery in time for your wedding or festive celebration.',
  },
];

const BOUTIQUE_FAQS: FaqItem[] = [
  {
    question: 'What is the starting price for Maggam and Aari blouse designs?',
    answer:
      'Minimal Aari and festive designs start from ₹2,000+, while detailed bridal Maggam, antique zardozi, and heavy kundan work scale depending on motif coverage, sleeve length, and stone density. Every design card displays either a fixed price, a starting estimate, or Price on Enquiry, with exact quotes confirmed on WhatsApp before crafting begins.',
  },
  {
    question: 'Do I have to provide my own fabric, or can HEMA BOUTIQUE arrange it?',
    answer:
      'You can choose either option. With Option 01 (Customer Fabric), you send or bring your saree blouse piece or fabric. With Option 02 (Boutique Fabric), HEMA BOUTIQUE sources matching silk, raw silk, velvet, or organza fabric paired to your saree shade and crafts the complete piece.',
  },
  {
    question: 'How long does it take to craft a custom blouse design?',
    answer:
      'Minimal festive and Aari blouses typically take 5–10 days, sleeve and neckline designs take 8–14 days, and intricate bridal Maggam ensembles take 14–24 days. Please share your event or muhurtham date on WhatsApp so we can confirm scheduling right away.',
  },
  {
    question: 'How do ordering and payments work if there is no online cart?',
    answer:
      'HEMA BOUTIQUE specializes in bespoke, made-to-order embroidery rather than off-the-shelf stock. Clicking "Order on WhatsApp" opens a pre-filled chat containing the Design ID and name so we can confirm fabric choice, customization details, timeline, and payment instructions directly with you.',
  },
  {
    question: 'How do you take measurements and customize neck or sleeve styles?',
    answer:
      'Once you enquire on WhatsApp, we guide you through simple blouse measurements (or reference blouse measurements), neckline shapes, and sleeve lengths—including short, elbow-length, or full bridal cuffs.',
  },
  {
    question: 'Can I customize colors or send my own design photograph?',
    answer:
      'Yes. You can adjust thread, zari, and bead colors on any signature design to match your saree photo, or share an entirely new reference photograph via our "Have Your Own Design?" WhatsApp consultation.',
  },
  {
    question: 'How should I care for handcrafted Maggam and Aari work?',
    answer:
      'We recommend dry-cleaning only, avoiding direct hot ironing over zardozi/beadwork, and storing your blouse wrapped gently in soft muslin cloth inside a breathable box away from moisture.',
  },
];

export function AboutPage() {
  const { settings } = useSiteData();
  const whatsappHref = getHeaderWhatsAppHref(settings);
  const customHref = getCustomDesignWhatsAppHref(settings);
  const displayPhone =
    settings.contactPhone || `+${sanitizeWhatsAppNumber(settings.whatsappNumber)}`;
  const displayHours =
    settings.businessHours || 'Monday – Saturday, 10:30 AM – 7:30 PM IST';
  const cleanEmail = settings.contactEmail.replace(/\s*\(Placeholder\)\s*/i, '').trim();

  useEffect(() => {
    setPageMeta({
      title: 'About HEMA BOUTIQUE — Maggam, Aari & Custom Bridal Process',
      description:
        'Learn about HEMA BOUTIQUE’s traditional Maggam work, Aari embroidery, two flexible fabric options, custom WhatsApp process, FAQs, and studio contact details.',
      canonicalPath: '/about',
      image: settings.heroImage?.url,
      imageAlt: settings.heroImage?.alt,
    });
    return () => resetPageMeta();
  }, [settings.heroImage?.url, settings.heroImage?.alt]);

  const localBusinessSchema = useMemo(
    () => buildLocalBusinessSchema(settings),
    [settings],
  );

  return (
    <PageTransition>
      <div>
        <StructuredData id="hema-about-business" data={localBusinessSchema} />
      {/* Header & Breadcrumb */}
      <section
        aria-label="About HEMA BOUTIQUE Header"
        className="border-b border-gold-hairline bg-ivory-surface py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-maroon">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </li>
              <li>
                <span aria-current="page" className="text-maroon">
                  About Us
                </span>
              </li>
            </ol>
          </nav>

          <SectionHeading
            as="h1"
            eyebrow="Royal Indian Craftsmanship"
            title="About HEMA BOUTIQUE"
            subtitle="Dedicated to preserving heirloom Maggam needlework, fine Aari embroidery, and bespoke bridal blouse artistry—crafted individually for every celebration."
          />
        </div>
      </section>

      {/* Brand Story */}
      <section aria-label="Brand Story" className="bg-ivory py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-md border border-[#C9A24B]/30 bg-maroon-deep shadow-[0_4px_24px_-6px_rgba(74,14,23,0.14)]">
                <img
                  src={
                    settings.heroImage?.url ||
                    '/images/placeholders/hero-royal-bridal.svg'
                  }
                  alt={
                    settings.heroImage?.alt ||
                    'HEMA BOUTIQUE Atelier Craftsmanship Preview'
                  }
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                {settings.isPlaceholder ? (
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-ink/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory">
                    Placeholder Atelier Photo
                  </span>
                ) : null}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {settings.isPlaceholder ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-hairline bg-ivory-surface px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Placeholder Brand Story — Founder &amp; Studio Details Pending</span>
                </div>
              ) : null}

              <h2 className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Handcrafted Stitch by Stitch for Your Cherished Occasions
              </h2>

              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                At <strong className="font-semibold text-ink">HEMA BOUTIQUE</strong>, every bridal and festive blouse begins with thoughtful design proportion—balancing intricate zardozi, antique beads, and silk thread shading with the drape and border of your saree.
              </p>

              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Rather than mass-produced templates or impersonal e-commerce checkouts, we work closely with each client over WhatsApp to customize necklines, sleeve lengths, fabric sourcing, and motif placement—from understated festive work starting at ₹2,000+ to heirloom bridal masterpieces.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  to="/designs"
                  variant="maroon"
                  rightIcon={<ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />}
                >
                  Explore Signature Designs
                </Button>
                <Button
                  href={customHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  onClick={() => trackWhatsAppClick({ clickType: 'custom_enquiry' })}
                >
                  Discuss a Custom Idea
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Specialities */}
      <section
        aria-label="Our Embroidery Specialities"
        className="border-t border-gold-hairline bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Atelier Expertise"
            title="Our Signature Specialities"
            subtitle="Three traditional handwork disciplines refined for modern bridal and festive silhouettes."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SPECIALITIES.map((spec) => (
              <div
                key={spec.title}
                className="flex flex-col rounded-md border border-[#C9A24B]/25 bg-ivory p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] transition-[border-color,box-shadow] duration-200 hover:border-[#C9A24B]/60 hover:shadow-[0_12px_28px_-8px_rgba(74,14,23,0.12)] sm:p-7"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {spec.eyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                  {spec.title}
                </h3>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-ink-muted">
                  {spec.description}
                </p>

                <ul className="mt-auto space-y-2 border-t border-gold-hairline/80 pt-4 text-xs text-ink sm:text-sm">
                  {spec.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp-emerald"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Design Process & Two Fabric Options */}
      <section
        aria-label="Custom Design Process"
        className="border-t border-gold-hairline bg-ivory py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seamless Personal Consultation"
            title="Our Custom Design Process"
            subtitle="Choose how you prefer to source your fabric, then collaborate directly with our team in three simple steps."
          />

          {/* Two Fabric Options Recap */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-ivory-surface text-maroon">
                <Scissors className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Fabric Option 01
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                  Provide Your Own Raw Material
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Send your running saree blouse piece or chosen silk material, and we craft the Maggam or Aari embroidery directly onto it.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-ivory-surface text-maroon">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Fabric Option 02
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                  Fabric Arranged By HEMA BOUTIQUE
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Share your saree photograph on WhatsApp and let us source shade-matched raw silk, pure silk, or organza to craft the complete piece.
                </p>
              </div>
            </div>
          </div>

          {/* 3-Step WhatsApp Flow */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-md border border-[#C9A24B]/25 bg-ivory-surface p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-maroon">
                  {item.step}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQs Accordion */}
      <section
        aria-label="Frequently Asked Questions"
        className="border-t border-gold-hairline bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Helpful Answers"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about fabric options, starting prices, timelines, and custom WhatsApp orders."
          />

          <div className="mt-10">
            <FaqAccordion items={BOUTIQUE_FAQS} />
          </div>
        </div>
      </section>

      {/* Contact & Boutique Location Section */}
      <section
        id="location"
        aria-label="Contact and Boutique Location"
        className="scroll-mt-36 border-t border-[#E8DDD0] bg-ivory py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visit or Message Us"
            title="Contact & Atelier Details"
            subtitle="Reach HEMA BOUTIQUE directly on WhatsApp for design consultations, custom quotes, and bridal scheduling."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Details Card */}
            <div className="flex flex-col justify-between rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8 lg:col-span-6">
              <div className="space-y-5">
                {settings.isPlaceholder ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E8DDD0] bg-ivory-surface px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Placeholder Contact &amp; Hours — Update in Sanity Studio
                  </div>
                ) : null}

                <ul className="space-y-4 text-sm text-ink">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        WhatsApp &amp; Phone
                      </p>
                      <p className="mt-0.5 font-medium">
                        {displayPhone}
                        {settings.isPlaceholder ? ' (Placeholder Number)' : ''}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${cleanEmail}`}
                        className="mt-0.5 inline-block break-all font-medium text-maroon underline decoration-[#C9A24B]/50 underline-offset-4 hover:text-maroon-hover"
                      >
                        {settings.contactEmail}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Atelier Hours
                      </p>
                      <p className="mt-0.5 font-medium">{displayHours}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        Boutique Address
                      </p>
                      <p className="mt-0.5 font-medium">{settings.address}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E8DDD0] pt-6">
                <Button
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="emerald"
                  leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => trackWhatsAppClick({ clickType: 'about_cta' })}
                >
                  Enquire on WhatsApp
                </Button>

                <Button
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  Instagram Profile
                </Button>
              </div>
            </div>

            {/* Map Embed / Placeholder */}
            {settings.googleMapsEmbedUrl ? (
              <div className="overflow-hidden rounded-md border border-[#E8DDD0] bg-white shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] lg:col-span-6">
                <iframe
                  src={settings.googleMapsEmbedUrl}
                  title="HEMA BOUTIQUE Atelier Location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[320px] w-full border-0"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-md border border-[#E8DDD0] bg-ivory-surface p-8 text-center shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] lg:col-span-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24B]/55 bg-white text-maroon">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Boutique Location Map
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                  Interactive Map Embed Placeholder
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                  This container is styled and ready for the official HEMA BOUTIQUE Google Maps embed URL in Sanity Site Settings once the studio location is finalized.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      </div>
    </PageTransition>
  );
}
