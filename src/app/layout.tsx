import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { clientConfig } from "@/config/clientConfig";
import "./globals.css";

export const metadata: Metadata = {
  title: `${clientConfig.companyName} | Instant Roof Estimate`,
  description: `Get an instant, no-obligation roofing estimate in ${clientConfig.city} from ${clientConfig.companyName}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const brandStyle = {
    "--brand-primary": clientConfig.primaryColor,
  } as CSSProperties;

  return (
    <html lang="en" style={brandStyle}>
      <body className="min-h-screen font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
