# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration to automatically track customer data, consultations, and contact form submissions.

## Step 1: Create a Google Sheets Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Amir Automation - Customer Data" (or any name you prefer)
4. Copy the spreadsheet ID from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - Copy the `SPREADSHEET_ID` part

## Step 2: Enable Google Sheets API

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click on it and press "Enable"

## Step 3: Create API Credentials

1. In Google Cloud Console, go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the generated API key
4. (Optional but recommended) Restrict the API key:
   - Click on the API key to edit it
   - Under "API restrictions", select "Restrict key"
   - Choose "Google Sheets API"
   - Under "Application restrictions", you can restrict by HTTP referrers if needed

## Step 4: Configure Spreadsheet Permissions

1. Open your Google Sheets spreadsheet
2. Click "Share" in the top right
3. Change permissions to "Anyone with the link can view" OR
4. Add the service account email (if using service account instead of API key)

## Step 5: Set Environment Variables

Add these environment variables to your Vercel project:

\`\`\`bash
GOOGLE_SHEETS_API_KEY=your_api_key_here
GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id_here
\`\`\`

### In Vercel Dashboard:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add both variables with their respective values
4. Redeploy your application

## Step 6: Test the Integration

1. Visit `/api/google-sheets` (GET request) to test the connection
2. The response will tell you if the integration is working correctly
3. Submit a form on your website to see if data appears in the spreadsheet

## Automatic Sheet Creation

The system will automatically create three sheets in your spreadsheet:

- **Consultations**: Tracks consultation bookings
- **Customers**: Tracks LinkedIn automation package purchases  
- **Contacts**: Tracks general contact form submissions

Each sheet will be created with appropriate headers when first used.

## Troubleshooting

### Common Issues:

1. **403 Forbidden Error**: 
   - Check that Google Sheets API is enabled
   - Verify API key permissions

2. **404 Not Found Error**:
   - Verify the spreadsheet ID is correct
   - Ensure the spreadsheet exists and is accessible

3. **401 Unauthorized Error**:
   - Check that your API key is valid
   - Ensure the spreadsheet has proper sharing permissions

### Testing the Connection:

You can test your setup by visiting: `https://your-domain.com/api/google-sheets`

This will return a JSON response indicating whether the integration is working.

## Security Notes

- Keep your API key secure and never commit it to version control
- Consider using IP restrictions on your API key for additional security
- Regularly rotate your API keys
- Monitor API usage in Google Cloud Console

## Data Structure

### Consultations Sheet:
- Timestamp, Name, Email, Phone, Company, Experience Level, Current Challenges, Goals, Status, Follow-up Date, Notes

### Customers Sheet:
- Timestamp, Name, Email, Phone, Company, Package, Monthly Value, LinkedIn Profile, Target Market, Current Marketing, Goals, Status, Onboarding Date, Campaign Start Date, Notes

### Contacts Sheet:
- Timestamp, Name, Email, Phone, Subject, Message, Status, Response Date, Notes
