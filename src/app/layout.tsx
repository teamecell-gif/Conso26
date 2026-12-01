import type { Metadata } from "next";
import "./globals.css";
import "./summit.css";

export const metadata: Metadata = {
  title: "Consortium '27 | Central India's Largest E-Summit | E-Cell VNIT",
  description: "The Annual Entrepreneurship & Management Summit of Visvesvaraya National Institute of Technology (VNIT) Nagpur. 05-07 February 2027.",
  icons: {
    icon: { url: "/consortium-27-icon.png", sizes: "128x128", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body id="page-top"
        className="antialiased bg-background text-foreground relative selection:bg-[#FF2E2E] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
