import type { Metadata } from 'next'
import Image from 'next/image'
import { Target, Eye, BadgeCheck } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { CtaSection } from '@/components/cta-section'
import { StatsCounter } from '@/components/stats-counter'
import { certifications, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: `Profil ${site.name}, kontraktor profesional di ${site.location}. Visi, misi, tim ahli, dan legalitas perusahaan.`,
}

const missions = [
  'Mengutamakan kualitas dan keselamatan kerja di setiap proyek.',
  'Menyelesaikan pekerjaan tepat waktu dan sesuai anggaran.',
  'Membangun komunikasi yang transparan dengan setiap klien.',
  'Menggunakan material bersertifikat dan teknologi konstruksi terkini.',
]

const team = [
  { name: 'Satino', role: 'Pendiri & Direktur Utama', initials: 'ST' },
  { name: 'Ir. Andika P.', role: 'Kepala Teknik / Site Manager', initials: 'AP' },
  { name: 'Rina Kusuma', role: 'Arsitek & Desain', initials: 'RK' },
  { name: 'Dimas Aryo', role: 'Quantity Surveyor', initials: 'DA' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="Tentang Kami"
        title="Tentang Rahayu Cipta Mandiri"
        description={`Kontraktor profesional yang berdiri sejak ${site.founded} di ${site.location}, berkomitmen membangun dengan integritas dan kualitas.`}
      />

      {/* Company profile */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/about.png"
                alt="Tim Rahayu Cipta Mandiri di lokasi proyek"
                width={720}
                height={560}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Profil Perusahaan"
              title="Membangun dengan Integritas Sejak 2022"
              align="left"
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                {site.name} adalah perusahaan kontraktor yang bergerak di bidang konstruksi
                bangunan, renovasi, pekerjaan sipil, serta konsultasi arsitektur dan MEP.
                Berlokasi di {site.location}, kami melayani klien residensial, komersial,
                industrial, hingga proyek pemerintah dan swasta.
              </p>
              <p>
                Dengan moto &ldquo;{site.tagline}&rdquo;, kami percaya bahwa setiap proyek adalah
                amanah. Tim kami bekerja dengan disiplin, transparan, dan mengutamakan mutu agar
                hasil akhir benar-benar sesuai harapan klien.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <StatsCounter />
        </div>
      </section>

      {/* Vision Mission */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-border bg-card p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Eye className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  Visi
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Menjadi perusahaan kontraktor terpercaya dan terdepan di wilayah Banten yang
                  dikenal karena kualitas, inovasi, dan kepuasan klien.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-2xl border border-border bg-card p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Target className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  Misi
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {missions.map((m) => (
                    <li key={m} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Tim Kami"
              title="Didukung oleh Tenaga Ahli Berpengalaman"
              description="Tim multidisiplin kami memastikan setiap proyek ditangani secara profesional dari perencanaan hingga eksekusi."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 80}>
                <div className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center">
                  <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-primary-foreground">
                    {member.initials}
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Legality */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Legalitas & Sertifikasi"
              title="Perusahaan Resmi & Tersertifikasi"
              description="Kami beroperasi dengan kelengkapan dokumen legal untuk menjamin kepercayaan dan keamanan setiap proyek."
            />
          </Reveal>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {certifications.map((c, i) => (
              <Reveal key={c.code} delay={i * 60}>
                <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-6 py-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/15">
                    <BadgeCheck className="h-6 w-6 text-accent" />
                  </span>
                  <div>
                    <p className="font-heading text-lg font-bold text-foreground">
                      {c.code}
                    </p>
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                  </div>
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
