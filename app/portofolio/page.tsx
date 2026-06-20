import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { PortfolioGallery } from '@/components/portfolio-gallery'
import { BeforeAfter } from '@/components/before-after'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'Portofolio Proyek',
  description:
    'Galeri proyek konstruksi, renovasi, dan pekerjaan sipil yang telah diselesaikan oleh Rahayu Cipta Mandiri di wilayah Tangerang dan sekitarnya.',
}

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portofolio"
        title="Karya Nyata yang Berbicara"
        description="Setiap proyek adalah bukti komitmen kami terhadap kualitas, ketepatan waktu, dan kepuasan klien."
        breadcrumb="Portofolio"
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Galeri Proyek"
            title="Jelajahi Proyek Kami"
            description="Saring berdasarkan kategori dan klik gambar untuk melihat detail proyek."
          />
          <div className="mt-10">
            <PortfolioGallery />
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Sebelum & Sesudah"
            title="Transformasi yang Terlihat"
            description="Geser slider untuk membandingkan kondisi bangunan sebelum dan sesudah kami renovasi."
          />
          <Reveal className="mt-10">
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
