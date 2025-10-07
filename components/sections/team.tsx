import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

const team = [
  {
    name: "Aarav Sharma",
    role: "Founder & CEO",
    bio: "Product & strategy. Mission-driven healthcare innovation.",
    img: "/images/team-aarav.jpg",
    alt: "Headshot of Aarav Sharma",
  },
  {
    name: "Dr. Meera Patel",
    role: "CTO — AI & Computer Vision",
    bio: "Leads perception systems and reliability at scale.",
    img: "/images/team-meera.jpg",
    alt: "Headshot of Dr. Meera Patel",
  },
  {
    name: "Jordan Kim",
    role: "CMO — Growth & Partnerships",
    bio: "Global partnerships across healthcare and education.",
    img: "/images/team-jordan.jpg",
    alt: "Headshot of Jordan Kim",
  },
]

export function Team() {
  return (
    <section id="team" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-balance">Team</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Backed by medical professionals and experienced product leaders.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {team.map((m) => (
            <Card key={m.name}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden border">
                    <Image src={m.img || "/placeholder.svg"} alt={m.alt} fill className="object-cover" sizes="48px" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{m.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{m.role}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{m.bio}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
