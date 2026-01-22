import { HeroSection } from "@/components/hero-section"
import { PackagesSection } from "@/components/packages-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="w-full">
      <HeroSection />
      <PackagesSection />
      <Footer />
    </main>
  )
}
