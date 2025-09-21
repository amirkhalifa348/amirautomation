import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 })
    }

    // Brevo API integration
    const brevoApiKey = process.env.BREVO_API_KEY

    if (!brevoApiKey) {
      console.log("[v0] Brevo API key not configured, skipping newsletter signup")
      return NextResponse.json({
        success: true,
        message: "Newsletter signup received (Brevo not configured)",
      })
    }

    console.log("[v0] Starting newsletter subscription for:", email)

    const brevoResponse = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "api-key": brevoApiKey,
      },
      body: JSON.stringify({
        email: email,
        attributes: {
          FIRSTNAME: "",
          LASTNAME: "",
          SOURCE: "Website Newsletter",
        },
        updateEnabled: true,
      }),
    })

    console.log("[v0] Brevo response status:", brevoResponse.status)

    if (brevoResponse.ok) {
      console.log("[v0] Successfully added contact to Brevo:", email)
      return NextResponse.json({
        success: true,
        message: "Successfully subscribed to newsletter",
      })
    } else {
      const errorData = await brevoResponse.json()
      console.log("[v0] Brevo API error:", errorData)

      // If contact already exists, still return success
      if (errorData.code === "duplicate_parameter") {
        console.log("[v0] Contact already exists, returning success")
        return NextResponse.json({
          success: true,
          message: "You're already subscribed to our newsletter!",
        })
      }

      return NextResponse.json(
        {
          success: false,
          error: "Unable to subscribe at this time. Please try again later.",
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("[v0] Newsletter signup error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Unable to subscribe at this time. Please try again later.",
      },
      { status: 500 },
    )
  }
}
