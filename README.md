# SMT Enerji Exhibition QR Landing Page

## How visitor data is saved
The form sends every submission to Google Apps Script. Apps Script records the data into Google Sheets, which works like Excel and can be downloaded as `.xlsx`.

## Setup
1. Open Google Drive and create a new Google Sheet.
2. Name it: `SMT Exhibition Leads`.
3. Go to Extensions > Apps Script.
4. Paste the content from `google-apps-script.gs`.
5. Save the project.
6. Click Deploy > New deployment.
7. Select type: Web app.
8. Execute as: Me.
9. Who has access: Anyone.
10. Deploy and copy the Web App URL.
11. Open `script.js` and replace:
   `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE`
   with your Web App URL.
12. Upload the site files to Netlify or your hosting.

## Form fields
- Company Name
- Full Name
- Email Address
- Phone Number optional
- Reason for Visit
- Additional Notes optional

## Reason options
- Request a Quotation
- Introduction / Meeting
- Business Visit
- Partnership / Collaboration

## QR text suggestion
Scan to Connect With Us
Company Info • Quotation • Partnership
