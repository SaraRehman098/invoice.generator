import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoicely | Professional Invoice Generator",
  description: "Create, customize, print, and download professional invoices.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
