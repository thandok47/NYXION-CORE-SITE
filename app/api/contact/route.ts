import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json()

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 })
    }

    // TODO: Integrate with email service, database, or CRM
    // Example: send to Nodemailer, Resend, or store in Supabase
    console.log("New contact submission:", { name, email, message })

    return NextResponse.json({ success: true, message: "Message received. We'll get back to you soon!" })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to process request." }, { status: 500 })
  }
}
