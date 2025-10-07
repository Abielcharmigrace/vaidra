export async function POST(req: Request) {
  // Basic server-side validation and echo
  const { name, email, message } = await req.json()

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 })
  }

  // Here you could integrate email, DB, or CRM.
  // For demo purposes, we log and return success.
  console.log("[v0] Contact message:", { name, email, message })

  return Response.json({ ok: true })
}
