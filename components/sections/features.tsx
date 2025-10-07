import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { AspectRatio } from "@/components/ui/aspect-ratio"

const features = [
  {
    title: "AI Image Diagnosis",
    desc: "Detects visible injuries, burns, or symptoms using computer vision.",
    img: "/images/feature-ai.jpg",
    alt: "Phone scanning a burn injury with AI overlay",
  },
  {
    title: "Step-by-step First Aid",
    desc: "Medically verified, voice-assisted guidance for immediate action.",
    img: "/images/feature-first-aid.jpg",
    alt: "Hands applying first aid bandage with clean kit nearby",
  },
  {
    title: "SOS & Location Connect",
    desc: "Instantly call ambulances or emergency contacts with live location.",
    img: "/images/feature-sos.jpg",
    alt: "Ambulance and phone showing location sharing",
  },
  {
    title: "Smart Medical Kit",
    desc: "Sync with IoT-enabled kits for supply checks and reorders.",
    img: "/images/feature-kit.jpg",
    alt: "Smart medical kit with sensors indicating low supplies",
  },
  {
    title: "Tele-Doctor",
    desc: "Connect with nearby medical professionals when needed.",
    img: "/images/feature-tele.jpg",
    alt: "Doctor on a telemedicine video call",
  },
  {
    title: "Offline Mode",
    desc: "Core first-aid library works without internet.",
    img: "/images/feature-offline.jpg",
    alt: "Phone displaying offline first-aid guide",
  },
]

export function Features() {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-balance">Core Capabilities</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          To make first aid accessible within 10 seconds of any emergency.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle className="text-lg">{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-3 rounded-md overflow-hidden border">
                  <AspectRatio ratio={16 / 9}>
                    <Image
                      src={f.img || "/placeholder.svg"}
                      alt={f.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </AspectRatio>
                </div>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
