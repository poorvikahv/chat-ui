export async function POST(req: Request) {
    const { message } = await req.json()
  
    await new Promise((res) => setTimeout(res, 1500))
  
    const replies = [
      "Nice 👀",
      "Tell me more",
      "Interesting...",
      `You said: ${message}`,
    ]
  
    const reply = replies[Math.floor(Math.random() * replies.length)]
  
    return Response.json({ reply })
  }