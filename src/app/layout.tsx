import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lead Assignment Workflow (n8n + Google Sheets + WhatsApp)",
  description: "Importable n8n workflow and setup guide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
