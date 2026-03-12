import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Feature = {
  text: string
  included: boolean
}

type PricingCardProps = {
  name: string
  description: string
  price: string
  period?: string
  features: Feature[]
  popular?: boolean
  ctaText: string
  ctaAction?: () => void
}

export function PricingCard({
  name,
  description,
  price,
  period = "/month",
  features,
  popular = false,
  ctaText,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border p-8",
        popular
          ? "border-primary bg-primary/5 shadow-lg"
          : "border-border bg-card"
      )}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-muted-foreground">{period}</span>
      </div>

      <ul className="mb-8 flex-1 space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check
              className={cn(
                "h-5 w-5 shrink-0",
                feature.included ? "text-primary" : "text-muted-foreground/40"
              )}
            />
            <span
              className={cn(
                "text-sm",
                feature.included ? "text-foreground" : "text-muted-foreground/60"
              )}
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={cn(
          "w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors",
          popular
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        )}
      >
        {ctaText}
      </button>
    </div>
  )
}
