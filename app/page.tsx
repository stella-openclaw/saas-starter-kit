import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PricingCard } from "@/components/pricing-card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Check, Zap, Shield, Users, Code, Globe, Lock } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built on Next.js 14 with App Router for optimal performance and SEO.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Authentication, authorization, and data protection handled for you.",
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Multi-tenant architecture with role-based access control built-in.",
  },
  {
    icon: Code,
    title: "Type Safe",
    description: "Full TypeScript support with generated types from your database schema.",
  },
  {
    icon: Globe,
    title: "Ready to Deploy",
    description: "One-click deploy to Vercel, Railway, or your preferred platform.",
  },
  {
    icon: Lock,
    title: "Payments Ready",
    description: "Stripe integration with subscriptions, billing, and customer portal.",
  },
]

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for side projects and MVPs",
    price: "$99",
    period: "one-time",
    features: [
      { text: "Next.js 14 + TypeScript", included: true },
      { text: "Authentication (NextAuth)", included: true },
      { text: "Database with Prisma", included: true },
      { text: "Basic UI Components", included: true },
      { text: "Email Integration", included: true },
      { text: "Stripe Payments", included: false },
      { text: "Team Management", included: false },
      { text: "API Keys & Webhooks", included: false },
    ],
    ctaText: "Get Starter",
  },
  {
    name: "Pro",
    description: "For serious SaaS businesses",
    price: "$249",
    period: "one-time",
    popular: true,
    features: [
      { text: "Everything in Starter", included: true },
      { text: "Stripe Subscriptions", included: true },
      { text: "Team Management", included: true },
      { text: "Admin Dashboard", included: true },
      { text: "API Keys System", included: true },
      { text: "Webhooks", included: true },
      { text: "Email Templates", included: true },
      { text: "Priority Support", included: true },
    ],
    ctaText: "Get Pro",
  },
]

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="text-xl font-bold">SaaS Starter Kit</span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center space-x-4">
              <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Features
              </Link>
              <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Pricing
              </Link>
              <Button variant="default" size="sm">
                Get Started
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container flex flex-col items-center justify-center gap-6 pb-12 pt-16 md:pb-20 lg:pb-24 lg:pt-24">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge variant="secondary" className="mb-2">
              v1.0 Now Available
            </Badge>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Build Your SaaS in{" "}
              <span className="text-primary">Days, Not Months</span>
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Production-ready Next.js starter with authentication, payments, and team management. 
              Skip the boilerplate and focus on what makes your product unique.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              View Documentation
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-primary" />
              <span>Open Source</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-primary" />
              <span>TypeScript</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-primary" />
              <span>MIT License</span>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container py-12 md:py-20 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Everything You Need
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Stop wasting time on infrastructure. Focus on building features that matter.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 pt-12 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="relative overflow-hidden rounded-lg border bg-background p-6 transition-colors hover:bg-muted/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="border-t bg-muted/50">
          <div className="container py-12 md:py-20 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
              <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
                Modern Tech Stack
              </h2>
              <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                Built with the best tools in the ecosystem. Battle-tested and production-ready.
              </p>
            </div>
            <div className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-8">
              {["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Stripe", "NextAuth", "shadcn/ui"].map((tech) => (
                <div
                  key={tech}
                  className="flex h-12 items-center rounded-lg bg-background px-6 font-medium shadow-sm"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="container py-12 md:py-20 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Simple Pricing
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              One-time purchase. Lifetime updates. No subscriptions.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t">
          <div className="container flex flex-col items-center gap-4 py-12 text-center md:py-20 lg:py-24">
            <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Ready to Build?
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Join hundreds of developers shipping faster with SaaS Starter Kit.
            </p>
            <Button size="lg" className="mt-4">
              Get Started Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-14 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2024 SaaS Starter Kit. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Documentation
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              GitHub
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Twitter
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
