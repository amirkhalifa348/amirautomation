# Amir Automation Website Setup

## Required Environment Variables

Add these to your Vercel project settings:

### Essential (Required)
- `NEXT_PUBLIC_CALENDLY_URL` - Your Calendly booking link
- `NEXT_PUBLIC_WHOP_PLAN_ID` - Your Whop plan ID for checkout

### Optional Google Sheets Integration

#### Method 1: Google Forms (Easiest - No API Key Required)
1. Create a Google Form with these fields:
   - Name (Short answer)
   - Email (Short answer) 
   - Phone (Short answer)
   - Company (Short answer)
   - Message (Paragraph)
   - Type (Short answer)
   - Timestamp (Short answer)

2. Connect the form to a Google Sheet
3. Get the form's submit URL and add as:
   - `NEXT_PUBLIC_GOOGLE_FORM_URL` - Your Google Form submit URL

## Setup Steps

1. **Deploy to Vercel**
   - Connect your GitHub repository
   - Add the environment variables above

2. **Configure Calendly**
   - Set up your Calendly account
   - Add your booking URL to `NEXT_PUBLIC_CALENDLY_URL`

3. **Configure Whop Checkout**
   - Set up your Whop plan
   - Add your plan ID to `NEXT_PUBLIC_WHOP_PLAN_ID`

4. **Optional: Set up Google Sheets**
   - Follow Method 1 (Google Forms) for automatic form data collection

## Testing

1. Test the contact form
2. Test the consultation booking
3. Test the purchase form and checkout
4. Verify Google Sheets are populated (if configured)

Simple setup with no email service required!
