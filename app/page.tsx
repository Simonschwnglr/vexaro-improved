import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Leistungen from '@/components/Leistungen'
import Portfolio from '@/components/Portfolio'
import UeberMich from '@/components/UeberMich'
import Kontakt from '@/components/Kontakt'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Leistungen />
        <Portfolio />
        <UeberMich />
        <Kontakt />
      </main>
      <Footer />
    </>
  )
}
