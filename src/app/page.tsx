export default function Page() {
  return (
    <main className="container">
      <span className="badge">n8n + Google Sheets + WhatsApp</span>
      <h1>Lead Assignment & Tracking Workflow</h1>
      <p>
        Import the n8n workflow below to automatically assign leads by location,
        notify the right team member on WhatsApp, and track lead status in Google
        Sheets until closed. Two-way WhatsApp messages from team members update
        the sheet in real time.
      </p>

      <h2>Download Workflow</h2>
      <p>
        <a href="/workflows/lead_assignment.json" download>
          Download n8n workflow JSON
        </a>
      </p>

      <h2>Google Sheets Structure</h2>
      <ul className="ul">
        <li><b>Spreadsheet</b>: one file with two sheets</li>
        <li>
          <b>Sheet: TeamMapping</b> ? columns: <code>location</code>, <code>memberName</code>, <code>memberPhoneE164</code>
        </li>
        <li>
          <b>Sheet: Leads</b> ? columns: <code>leadId</code>, <code>name</code>, <code>phoneE164</code>, <code>location</code>, <code>assignedTo</code>, <code>assignedPhoneE164</code>, <code>status</code>, <code>lastUpdate</code>, <code>notes</code>
        </li>
      </ul>

      <h2>n8n Environment Variables (in Settings ? Variables)</h2>
      <ul className="ul">
        <li><code>WHATSAPP_TOKEN</code> ? WhatsApp Cloud API token</li>
        <li><code>WHATSAPP_PHONE_NUMBER_ID</code> ? Cloud API phone number ID</li>
        <li><code>SHEETS_SPREADSHEET_ID</code> ? target Google Sheet ID</li>
      </ul>

      <h2>Webhook Endpoints</h2>
      <ul className="ul">
        <li>
          <b>New Lead</b>: POST to n8n webhook <code>/lead-ingest</code> with JSON: {`{ name, phoneE164, location, leadId }`}
        </li>
        <li>
          <b>WhatsApp Inbound</b>: Configure Meta webhook to n8n <code>/whatsapp-inbound</code>
        </li>
      </ul>

      <h2>Behavior</h2>
      <ul className="ul">
        <li>New leads are matched to a team member by <code>location</code> from <code>TeamMapping</code>.</li>
        <li>Lead row is appended/updated in <code>Leads</code>.</li>
        <li>Assigned member receives a WhatsApp message with lead details.</li>
        <li>Inbound WhatsApp messages like <code>status: closed</code> update the row, others are appended to <code>notes</code>.</li>
      </ul>

      <p className="small">
        After import, set Google Sheets credentials on the Google Sheets nodes and ensure the spreadsheet ID matches.
      </p>
    </main>
  );
}
