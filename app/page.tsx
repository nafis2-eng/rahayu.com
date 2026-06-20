import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Clock,
  BadgeCheck,
  Wallet,
  Star,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { StatsCounter } from '@/components/stats-counter'
import { ServiceCard } from '@/components/service-card'
import { ProjectCard } from '@/components/project-card'
import { CtaSection } from '@/components/cta-section'
import {
  services,
  projects,
  testimonials,
  blogPosts,
  certifications,
  site,
  waLink,
} from '@/lib/site'

const advantages = [
  {
    icon: ShieldCheck,
    title: 'Legalitas Lengkap',
    desc: 'Perusahaan resmi dengan SIUJK, NIB, dan SBU untuk jaminan keamanan proyek Anda.',
  },
  {
    icon: Clock,
    title: 'Tepat Waktu',
    desc: 'Manajemen proyek yang disiplin memastikan pengerjaan selesai sesuai jadwal.',
  },
  {
    icon: Wallet,
    title: 'Harga Transparan',
    desc: 'RAB terperinci tanpa biaya tersembunyi, sesuai dengan anggaran yang disepakati.',
  },
  {
    icon: BadgeCheck,
    title: 'Mutu Terjamin',
    desc: 'Material bersertifikat dan pengawasan ketat di setiap tahap konstruksi.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Proyek konstruksi modern Rahayu Cipta Mandiri"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/40" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col px-4 py-24 md:px-6 md:py-36">
          <div className="max-w-2xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Kontraktor Terpercaya di {site.location}
            </span>
            <h1 className="animate-fade-up mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance text-primary-foreground md:text-6xl">
              Membangun Kepercayaan, Mewujudkan Impian
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              {site.name} menghadirkan layanan konstruksi, renovasi, dan pekerjaan sipil
              profesional dengan mutu tinggi, tepat waktu, dan harga transparan.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-11 bg-accent px-6 text-accent-foreground hover:bg-accent/90',
                )}
              >
                <MessageCircle className="h-5 w-5" />
                Konsultasi Gratis
              </a>
              <Link
                href="/portofolio"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'outline' }),
                  'h-11 border-primary-foreground/30 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground',
                )}
              >
                Lihat Portofolio
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <StatsCounter />
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Layanan Kami"
              title="Solusi Konstruksi Menyeluruh"
              description="Dari membangun dari nol hingga renovasi dan infrastruktur, kami menangani setiap kebutuhan proyek Anda dengan standar profesional."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 80}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/about.png"
                alt="Tim profesional Rahayu Cipta Mandiri"
                width={720}
                height={560}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Mengapa Memilih Kami"
              title="Mitra Konstruksi yang Bisa Anda Andalkan"
              description="Kami berkomitmen menghadirkan hasil terbaik dengan integritas, ketepatan waktu, dan kualitas yang teruji."
              align="left"
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {advantages.map((a) => (
                <div key={a.title} className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {a.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {a.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured projects */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Portofolio"
              title="Proyek Unggulan Kami"
              description="Beberapa karya yang telah kami selesaikan untuk klien residensial, komersial, dan industrial."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, i) => (
              <Reveal key={project.slug} delay={i * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/portofolio"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-6')}
            >
              Lihat Semua Proyek
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Testimoni"
              title="Apa Kata Klien Kami"
              description="Kepuasan klien adalah ukuran keberhasilan kami."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        {t.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {t.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <p className="text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Legalitas &amp; Sertifikasi
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {certifications.map((c) => (
                <div
                  key={c.code}
                  className="flex flex-col items-center rounded-xl border border-border bg-card px-4 py-6 text-center"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/15">
                    <BadgeCheck className="h-6 w-6 text-accent" />
                  </span>
                  <span className="mt-3 font-heading text-lg font-bold text-foreground">
                    {c.code}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Blog preview */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Blog & Artikel"
              title="Wawasan & Tips Konstruksi"
              description="Edukasi seputar dunia konstruksi, tren desain, dan tips membangun hunian impian."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image || '/placeholder.svg'}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {post.category}
                    </span>
                    <h3 className="mt-2 font-heading text-base font-bold leading-snug text-foreground">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 text-xs text-muted-foreground">
                      {post.date} &middot; {post.readingTime}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
