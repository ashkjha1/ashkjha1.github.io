import type { Metadata } from "next";
import "./globals.css";
import "./ink.css";
import { gothic, kanji, marker } from "./fonts";
import Nav from "./components/Nav";
import { links } from "./data";

export const metadata: Metadata = {
  metadataBase: new URL("https://ashkjha1.github.io"),
  // Proves ownership to Google Search Console; it must stay in place.
  verification: { google: "V_A6J2EFLFNaQYxppMaP6w3v1lRqu8Wj0-AljhzAAd0" },
  title: {
    default: "Ashish Kumar Jha | AI Engineer",
    template: "%s | Ashish Kumar Jha",
  },
  description:
    "AI Engineer building production GenAI, agentic AI and RAG systems. Based in New Delhi, India.",
  openGraph: {
    type: "website",
    siteName: "Ashish Kumar Jha",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@ash0x08",
  },
};

// The visitor's own choice wins; otherwise follow the device setting.
const themeScript = `var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${marker.variable} ${kanji.variable} ${gothic.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <div className="shell mx-auto flex min-h-screen max-w-[1200px] flex-col gap-16 px-5 pb-10 pt-6 md:gap-[72px]">
          <a href="#content" className="skip-link">Skip to content</a>
          <Nav />
          <main id="content" className="flex flex-1 flex-col gap-[72px]">{children}</main>
          <footer className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-mu">
            <span>© {new Date().getFullYear()} Ashish Kumar Jha</span>
            <div className="flex gap-5">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 min-w-8 items-center justify-center hover:text-ac">
                  {l.label}
                </a>
              ))}
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
