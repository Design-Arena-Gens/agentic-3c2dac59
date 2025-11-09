# Lead Assignment & Tracking (n8n + Google Sheets + WhatsApp)

This repo ships a ready-to-import n8n workflow and a minimal Next.js site that documents setup and provides the export file.

## What it does

- Auto-assigns incoming leads to team members based on `location` using a Google Sheet mapping
- Appends the lead to a `Leads` sheet and keeps status until closed
- Notifies the assigned team member on WhatsApp via WhatsApp Cloud API
- Two-way: inbound WhatsApp messages from the team update the lead row

## Google Sheets

Create a Spreadsheet with two sheets:

- TeamMapping: columns → `location`, `memberName`, `memberPhoneE164`
- Leads: columns → `leadId`, `name`, `phoneE164`, `location`, `assignedTo`, `assignedPhoneE164`, `status`, `lastUpdate`, `notes`

Grant your n8n Google credential access to this spreadsheet and note its ID.

## n8n Import & Variables

1. Import `public/workflows/lead_assignment.json` into n8n
2. Add Environment Variables (Settings → Variables):
   - `WHATSAPP_TOKEN`: WhatsApp Cloud API token
   - `WHATSAPP_PHONE_NUMBER_ID`: your Cloud API phone number ID
   - `SHEETS_SPREADSHEET_ID`: your Google Sheet ID
3. Open the Google Sheets nodes in the workflow and select your credential

## Webhooks

- New Lead (POST): `/lead-ingest` → body: `{ name, phoneE164, location, leadId }`
- WhatsApp Inbound (POST): `/whatsapp-inbound` (configure in Meta App)

Notes:
- The workflow replies to team updates like `status: in_progress` or `status: closed` by updating the row.
- Add more commands as needed in the Function nodes.

## Run the site locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build & start

```bash
npm run build
npm run start
```

## Deploy (Vercel)

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-3c2dac59
```

Then verify:

```bash
curl https://agentic-3c2dac59.vercel.app
```