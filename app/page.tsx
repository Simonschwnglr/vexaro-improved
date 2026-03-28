import Navbar from '@/components/Navbar'
import HeroImproved from '@/components/HeroImproved'
import Leistungen from '@/components/Leistungen'
import CaseStudies from '@/components/CaseStudies'
import Testimonials from '@/components/Testimonials'
import BlogPreview from '@/components/BlogPreview'
import UeberMich from '@/components/UeberMich'
import Kontakt from '@/components/Kontakt'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroImproved />
        <Leistungen />
        <CaseStudies />
        <Testimonials />
        <BlogPreview />
        <UeberMich />
        <Kontakt />
      </main>
      <Footer />
    </>
  )
}
