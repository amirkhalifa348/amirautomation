export async function submitToGoogleSheets(data: any) {
  try {
    // Using Google Forms as a simple backend for Google Sheets
    // This method doesn't require API keys - just a Google Form that feeds into a Sheet
    const GOOGLE_FORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL

    if (!GOOGLE_FORM_URL) {
      console.log("Google Form URL not configured, skipping sheets integration")
      return { success: false, error: "Google Form URL not configured" }
    }

    // Create form data for Google Forms submission
    const formData = new FormData()

    // Map data to Google Form field IDs (these need to be configured)
    formData.append("entry.1234567890", data.name || "") // Name field
    formData.append("entry.1234567891", data.email || "") // Email field
    formData.append("entry.1234567892", data.phone || "") // Phone field
    formData.append("entry.1234567893", data.company || "") // Company field
    formData.append("entry.1234567894", data.message || "") // Message field
    formData.append("entry.1234567895", data.type || "") // Type field (consultation/purchase)
    formData.append("entry.1234567896", new Date().toISOString()) // Timestamp

    // Submit to Google Form (which automatically populates the connected Sheet)
    const response = await fetch(GOOGLE_FORM_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors", // Required for Google Forms
    })

    return { success: true }
  } catch (error) {
    console.error("Error submitting to Google Sheets:", error)
    return { success: false, error: "Failed to submit to Google Sheets" }
  }
}

// Alternative: Use a service like Zapier webhook
export async function submitToZapier(data: any) {
  try {
    const ZAPIER_WEBHOOK_URL = process.env.NEXT_PUBLIC_ZAPIER_WEBHOOK_URL

    if (!ZAPIER_WEBHOOK_URL) {
      console.log("Zapier webhook URL not configured")
      return { success: false, error: "Zapier webhook not configured" }
    }

    const response = await fetch(ZAPIER_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
        source: "amir-automation-website",
      }),
    })

    if (response.ok) {
      return { success: true }
    } else {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  } catch (error) {
    console.error("Error submitting to Zapier:", error)
    return { success: false, error: "Failed to submit to Zapier" }
  }
}
