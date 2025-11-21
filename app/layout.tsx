import type { Metadata } from "next";
import { CopilotKit } from "@copilotkit/react-core";
import "./globals.css";
import "@copilotkit/react-ui/styles.css";

export const metadata: Metadata = {
  title: "MediCare AI - Patient Management System",
  description: "AI-powered medical patient management and healthcare analytics",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <CopilotKit runtimeUrl="/api/copilotkit" agent="medical_agent">
          {children}
        </CopilotKit>
      </body>
    </html>
  );
}
