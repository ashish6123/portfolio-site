import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ExternalLink } from "@/components/ExternalLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/data/site";
import "./globals.css";

const text = Source_Serif_4({
  variable: "--font-text",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const code = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const description = `${site.positioning} Final-year at IIT Patna, based in ${site.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}, ${site.title}`,
    description,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}, ${site.title}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#171614" },
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
  ],
};

// Runs before paint: a saved choice wins, then the system setting, else light.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.title,
  description: site.positioning,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Patna" },
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [site.github, site.linkedin],
};

const nav = [
  { href: "/#work", label: "projects" },
  { href: "/#experience", label: "experience" },
  { href: "/#open-source", label: "open source" },
  { href: "/resume", label: "resume" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${text.variable} ${code.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <div className="wrap">
          <header className="masthead">
            <Link href="/" className="name">
              {site.name}
            </Link>
            <nav aria-label="Site">
              {nav.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </header>
        </div>
        <main id="main" className="min-w-0">
          {children}
        </main>
        <div className="wrap">
          <footer className="site-footer meta">
            <span>
              {site.name}, {site.updated}.
            </span>
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              <ExternalLink href={site.github}>GitHub</ExternalLink>
              <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
              <a href={`mailto:${site.email}`}>Email</a>
              <ThemeToggle />
            </span>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
