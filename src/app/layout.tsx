import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thrive — Stay Informed, Stay Relevant",
  description:
    "Your personalized news hub for work, social life, family, and school. Get the talking points that matter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
