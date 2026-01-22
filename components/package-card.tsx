"use client"

interface PackageCardProps {
  title: string
  description: string
  features: string[]
  buttonText: string
  buttonColor: "primary" | "accent"
}

export function PackageCard({ title, description, features, buttonText, buttonColor }: PackageCardProps) {
  const buttonClasses = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    accent: "bg-accent text-accent-foreground hover:opacity-90",
  }

  return (
    <div className="flex flex-col rounded-xl bg-card shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>

      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="text-primary font-bold mt-1">✓</span>
            <span className="text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-3 rounded-lg font-semibold transition-opacity duration-200 ${buttonClasses[buttonColor]}`}
      >
        {buttonText}
      </button>
    </div>
  )
}
