import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const tiers = [
  {
    name: "Free",
    price: "$0",
    features: ["Basic AI scans", "Offline first-aid library", "Community support"],
    cta: "Get Started",
    variant: "secondary" as const,
  },
  {
    name: "Pro",
    price: "$9/mo",
    features: ["Priority SOS routing", "Personalized assistance", "Analytics & history"],
    cta: "Start Pro",
    variant: "default" as const,
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: ["APIs & admin dashboards", "White-label", "SLA & dedicated support"],
    cta: "Contact Sales",
    variant: "secondary" as const,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-balance">Pricing</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">Transparent plans for individuals and organizations.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name}>
              <CardHeader>
                <CardTitle className="flex items-baseline justify-between">
                  <span>{t.name}</span>
                  <span className="text-xl">{t.price}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {t.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
                <Button className="mt-4" variant={t.variant}>
                  {t.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
