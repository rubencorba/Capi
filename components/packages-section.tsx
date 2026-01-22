"use client"

import { PackageCard } from "./package-card"

export function PackagesSection() {
  return (
    <section id="packages" className="w-full py-16 md:py-24 px-4 md:px-12 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16 text-balance">
          Website Packages
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <PackageCard
            title="Standard Website"
            description="Perfect for businesses getting started online with a professional web presence."
            features={[
              "Responsive design",
              "Up to 5 pages",
              "Contact form",
              "Mobile optimized",
              "Basic SEO setup",
              "SSL certificate",
            ]}
            buttonText="Get Started"
            buttonColor="primary"
          />

          <PackageCard
            title="Premium Website"
            description="Advanced features for growing businesses that need more power and flexibility."
            features={[
              "Everything in Standard",
              "Unlimited pages",
              "Advanced analytics",
              "Blog integration",
              "E-commerce ready",
              "Priority support",
              "Custom domain",
              "Performance optimization",
            ]}
            buttonText="Choose Premium"
            buttonColor="accent"
          />
        </div>
      </div>
    </section>
  )
}
