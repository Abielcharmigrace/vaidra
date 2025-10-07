"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { name: "TAM", value: 600, label: "$600B" },
  { name: "SAM", value: 70, label: "$70B" },
  { name: "SOM", value: 0.15, label: "$150M" },
]

export function Market() {
  return (
    <section id="market" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-balance">Market Insights</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Clear, quantifiable path from global AI-in-healthcare to early adopters: schools, families, workplaces.
        </p>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>TAM / SAM / SOM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              TAM: Global AI-in-healthcare ~$600B by 2034 • SAM: Target markets ~$70B • SOM: ~$150M in 3 years
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
