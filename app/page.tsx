import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { Market } from "@/components/sections/market"
import { Pricing } from "@/components/sections/pricing"
import { Team } from "@/components/sections/team"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Market />
      <Pricing />
      <Team />
      <Contact />
      <Footer />
    </main>
  )
}
