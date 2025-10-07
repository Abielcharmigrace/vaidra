"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(formData: FormData) {
    setStatus("sending")
    setError(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      })
      if (!res.ok) throw new Error("Failed to send")
      setStatus("sent")
    } catch (e: any) {
      setError(e?.message || "Something went wrong")
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-balance">Contact</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Partnerships, pilots, or investments — we’d love to hear from you.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                action={async (fd) => {
                  await onSubmit(fd as any)
                }}
                className="grid gap-3"
              >
                <div className="grid gap-1">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input id="name" name="name" required />
                </div>
                <div className="grid gap-1">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input id="email" type="email" name="email" required />
                </div>
                <div className="grid gap-1">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea id="message" name="message" required rows={5} />
                </div>
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send"}
                </Button>
                {status === "sent" && <p className="text-sm text-primary">Thanks! We’ll get back to you soon.</p>}
                {status === "error" && <p className="text-sm text-destructive">{error}</p>}
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>Email: contact@vaidra.health</p>
              <p>Phone: +1 (555) 010-2025</p>
              <p>Address: 123 Health Ave, Suite 10, San Francisco, CA</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
