import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import { links } from "./data";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://ashkjha1.github.io"),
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

const themeScript = `var t="light";try{if(localStorage.getItem("theme")==="dark")t="dark"}catch(e){}document.documentElement.dataset.theme=t`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <div className="shell mx-auto flex min-h-screen max-w-[1200px] flex-col gap-16 px-5 pb-10 pt-6 md:gap-[72px]">
          <Nav />
          <main className="flex flex-1 flex-col gap-[72px]">{children}</main>
          <footer className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-mu">
            <span>© {new Date().getFullYear()} Ashish Kumar Jha</span>
            <div className="flex gap-5">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-ac">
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
