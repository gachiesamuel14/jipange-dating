import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jipange - Dating in Kenya",
  description: "Location-based matchmaking for people in Kenya. Connect with singles in your county.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}