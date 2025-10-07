import { generateObject } from "ai"
import { z } from "zod"

const diagnosisSchema = z.object({
  conditionGuess: z.string().describe("Likely visible condition or injury"),
  severity: z.enum(["low", "moderate", "high", "critical"]),
  firstAidSteps: z.array(z.string()).min(1).describe("Immediate step-by-step first-aid actions"),
  sosRecommended: z.boolean().describe("Whether to call emergency services immediately"),
})

export async function POST(req: Request) {
  const { file } = await req.json()

  // For production, consider file size limits, content validation, and abuse prevention.
  const result = await generateObject({
    model: "openai/gpt-5", // via Vercel AI Gateway
    schema: diagnosisSchema,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Analyze this injury image and provide triage details." },
          {
            type: "file",
            data: file?.data,
            mediaType: file?.mediaType || "image/jpeg",
            filename: file?.filename || "injury.jpg",
          },
        ],
      },
    ],
    maxOutputTokens: 400,
  })

  return Response.json(result.object)
}
