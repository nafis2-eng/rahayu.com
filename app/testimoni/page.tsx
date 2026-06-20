import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { TestimonialCard } from '@/components/testimonial-card'
import { Reveal } from '@/components/reveal'
import { CtaSection } from '@/components/cta-section'
import { testimonials, stats, certifications } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Testimoni Klien',
  description:
    'Apa kata klien kami tentang layanan konstruksi dan renovasi Rahayu Cipta Mandiri. Kepuasan klien adalah prioritas utama kami.',
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimoni"
        title="Kepercayaan yang Kami Jaga"
        description="Kepuasan klien adalah tolok ukur keberhasilan kami. Inilah pengalaman mereka bekerja sama dengan kami."
        breadcrumb="Testimoni"
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Suara Klien"
            title="Cerita dari Mereka yang Mempercayai Kami"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <TestimonialCard {...t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-heading text-4xl font-extrabold text-accent md:text-5xl">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="mt-2 text-sm text-primary-foreground/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Legalitas"
            title="Terdaftar & Tersertifikasi Resmi"
            description="Kami beroperasi secara legal dan profesional dengan kelengkapan perizinan badan usaha."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {certifications.map((c, i) => (
              <Reveal key={c.code} delay={i * 80}>
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-border bg-card p-6 text-center">
                  <span className="font-heading text-xl font-bold text-primary">{c.code}</span>
                  <span className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {c.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
