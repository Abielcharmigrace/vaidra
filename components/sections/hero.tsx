"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Image from "next/image"

type DiagnoseResult = {
  conditionGuess: string
  severity: "low" | "moderate" | "high" | "critical"
  firstAidSteps: string[]
  sosRecommended: boolean
}

async function fileToBase64(file: File) {
  const buf = await file.arrayBuffer()
  const bytes = new Uint8Array(buf)
  let binary = ""
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i])
  return btoa(binary)
}

export function Hero() {
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<DiagnoseResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onFile = async (file?: File | null) => {
    setError(null)
    setResult(null)
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    setLoading(true)
    try {
      const base64 = await fileToBase64(file)
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          file: {
            data: base64,
            mediaType: file.type || "image/jpeg",
            filename: file.name || "injury.jpg",
          },
        }),
      })
      if (!res.ok) throw new Error("Diagnosis failed")
      const json = await res.json()
      setResult(json)
    } catch (e: any) {
      setError(e?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="hero" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid gap-10 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold text-balance">AI first-aid within 10 seconds. Anywhere.</h1>
          <p className="mt-4 text-muted-foreground text-pretty">
            Vaidra analyzes injury images, gives step-by-step guidance, and can alert emergency services with your live
            location.
          </p>
          <div className="mt-6 flex gap-3">
            <Button onClick={() => document.getElementById("image-input")?.click()}>Upload injury image</Button>
            <Button variant="secondary" asChild>
              <a href="#features">Explore features</a>
            </Button>
          </div>

          <ul className="mt-6 grid gap-2 text-sm text-muted-foreground">
            <li>• AI Visual Diagnosis</li>
            <li>• Verified First-Aid Steps (voice assisted)</li>
            <li>• SOS Connect with live location</li>
            <li>• Smart Medical Kit sync + Offline library</li>
          </ul>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="p-4 border-b">
              <label htmlFor="image-input" className="block font-medium">
                Quick triage demo
              </label>
              <Input
                id="image-input"
                type="file"
                accept="image/*"
                capture="environment"
                className="mt-2"
                onChange={(e) => onFile(e.target.files?.[0])}
              />
            </div>

            <div className="grid md:grid-cols-2">
              <div className="p-4 min-h-64 flex items-center justify-center bg-card">
                {preview ? (
                  // set crossOrigin for canvas use if needed; Image here is safe
                  <Image
                    src={preview || "/placeholder.svg"}
                    alt="Uploaded injury preview"
                    width={320}
                    height={240}
                    className="rounded-md object-cover"
                  />
                ) : (
                  <Image
                    src={`/placeholder.svg?height=240&width=320&query=Injury%20upload%20placeholder`}
                    alt="Upload placeholder"
                    width={320}
                    height={240}
                    className="rounded-md object-cover"
                  />
                )}
              </div>
              <div className="p-4">
                {loading && <p className="text-sm">Analyzing image…</p>}
                {error && <p className="text-sm text-destructive">{error}</p>}
                {!loading && result && (
                  <div className="space-y-2">
                    <p className="text-sm">
                      Condition: <span className="font-medium">{result.conditionGuess}</span>
                    </p>
                    <p className="text-sm">
                      Severity:{" "}
                      <span className={result.severity === "critical" ? "text-accent font-semibold" : "font-semibold"}>
                        {result.severity}
                      </span>
                    </p>
                    <div>
                      <p className="text-sm font-medium">First-Aid Steps:</p>
                      <ol className="mt-1 list-decimal pl-5 text-sm space-y-1">
                        {result.firstAidSteps.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                    </div>
                    {result.sosRecommended && (
                      <div className="text-sm">
                        SOS Recommended. If in danger, call local emergency services immediately.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
