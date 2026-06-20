import type { Metadata } from 'next'
import { BadgeCheck, MessageCircle, PencilRuler, HardHat, KeyRound } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ServiceIcon } from '@/components/service-icon'
import { CtaSection } from '@/components/cta-section'
import { services, site, waLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Layanan',
  description: `Layanan ${site.name}: konstruksi bangunan, renovasi & remodeling, pekerjaan sipil, dan konsultasi arsitektur & MEP di ${site.location}.`,
}

const process = [
  {
    icon: MessageCircle,
    title: 'Konsultasi',
    desc: 'Diskusi kebutuhan, anggaran, dan ekspektasi proyek Anda secara gratis.',
  },
  {
    icon: PencilRuler,
    title: 'Desain & RAB',
    desc: 'Penyusunan desain, gambar kerja, dan rencana anggaran biaya yang detail.',
  },
  {
    icon: HardHat,
    title: 'Pelaksanaan',
    desc: 'Eksekusi konstruksi dengan pengawasan ketat dan laporan progres berkala.',
  },
  {
    icon: KeyRound,
    title: 'Serah Terima',
    desc: 'Quality control akhir dan serah terima proyek beserta garansi pengerjaan.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Layanan"
        title="Layanan Konstruksi Profesional"
        description="Kami menyediakan rangkaian layanan lengkap untuk memenuhi setiap kebutuhan pembangunan dan renovasi Anda."
      />

      {/* Detailed services */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-16 px-4 md:px-6 md:space-y-24">
          {services.map((service, i) => (
            <Reveal key={service.slug}>
              <div
                id={service.slug}
                className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2"
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <ServiceIcon icon={service.icon} className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 font-heading text-2xl font-bold text-foreground md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(
                      `Halo ${site.name}, saya ingin konsultasi untuk layanan ${service.title}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants(),
                      'mt-7 h-10 bg-accent px-4 text-accent-foreground hover:bg-accent/90',
                    )}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Tanya Layanan Ini
                  </a>
                </div>
                <div
                  className={`rounded-2xl border border-border bg-secondary p-8 ${
                    i % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    {service.features.map((f, idx) => (
                      <div
                        key={f}
                        className="rounded-xl border border-border bg-card p-5"
                      >
                        <span className="font-heading text-2xl font-extrabold text-accent/30">
                          0{idx + 1}
                        </span>
                        <p className="mt-2 text-sm font-medium text-foreground">{f}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Cara Kerja Kami"
              title="Proses yang Jelas & Terstruktur"
              description="Empat langkah sederhana dari ide hingga proyek selesai."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <div className="relative h-full rounded-xl border border-border bg-card p-6">
                  <span className="font-heading text-sm font-bold text-accent">
                    Langkah {i + 1}
                  </span>
                  <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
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
