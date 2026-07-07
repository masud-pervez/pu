import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Purrfect Universe | Building Companies, Empowering People",
    template: "%s | Purrfect Universe",
  },
  description: "Purrfect Universe is a futuristic business ecosystem, home to pioneering companies in software, technology, healthcare, and member-driven innovation. Explore our universe, meet our people, and build the future with us.",
  metadataBase: new URL("https://purrfect.universe"),
  openGraph: {
    title: "Purrfect Universe | Building Companies, Empowering People",
    description: "Discover our companies, leadership, members, and roadmap to global expansion and innovation.",
    url: "https://purrfect.universe",
    siteName: "Purrfect Universe",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Purrfect Universe | Building Companies, Empowering People",
    description: "Discover our companies, leadership, members, and roadmap to global expansion and innovation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030014] text-slate-100 selection:bg-purple-600/30 selection:text-purple-200">
        {children}
      </body>
    </html>
  );
}
