import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, email, phone, subject, message } = await request.json()

    if (!firstName || !lastName || !email || !subject || !message) {
      return NextResponse.json({ error: "Required fields are missing" }, { status: 400 })
    }

    // Brevo API integration
    const brevoApiKey = process.env.BREVO_API_KEY

    if (!brevoApiKey) {
      console.log("Brevo API key not configured, skipping contact email")
      return NextResponse.json({
        success: true,
        message: "Contact form received (Brevo not configured)",
      })
    }

    // Send email to amir@amirautomation.com
    const emailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "api-key": brevoApiKey,
      },
      body: JSON.stringify({
        sender: {
          name: "Amir Automation Contact Form",
          email: "noreply@amirautomation.com",
        },
        to: [
          {
            email: "amir@amirautomation.com",
            name: "Amir",
          },
        ],
        subject: `New Contact Form: ${subject}`,
        htmlContent: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
          <hr>
          <p><em>This message was sent from the contact form on amirautomation.com</em></p>
        `,
        textContent: `
          New Contact Form Submission
          
          Name: ${firstName} ${lastName}
          Email: ${email}
          Phone: ${phone || "Not provided"}
          Subject: ${subject}
          
          Message:
          ${message}
          
          This message was sent from the contact form on amirautomation.com
        `,
      }),
    })

    if (emailResponse.ok) {
      console.log("Successfully sent contact form email to amir@amirautomation.com")
      return NextResponse.json({
        success: true,
        message: "Contact form submitted successfully",
      })
    } else {
      const errorData = await emailResponse.json()
      console.error("Brevo email API error:", errorData)
      throw new Error("Failed to send contact email")
    }
  } catch (error) {
    console.error("Contact form submission error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit contact form",
      },
      { status: 500 },
    )
  }
}
