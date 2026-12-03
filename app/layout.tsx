import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { flags } from "@/content/flags";
import { person } from "@/content/person";
import { site } from "@/content/site";
import { enabledNav, routeLabels } from "@/lib/routes";
import { siteOrigin } from "@/lib/seo";
import { PRESET_COLORS } from "@/lib/theme";
import { PRELOADER_KEY } from "@/lib/constants";
import { CursorHost } from "@/components/layout/CursorHost";
import { Footer } from "@/components/layout/Footer";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { Header } from "@/components/layout/Header";
import { MenuProvider } from "@/components/layout/MenuContext";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { PageTransitionProvider } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { SkipLink } from "@/components/layout/SkipLink";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PlaceholderHighlighter } from "@/components/dev/PlaceholderHighlighter";
import { displayFont, monoFont, textFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin(),
  title: {
    default: `${person.fullName} | ${person.title}, ${person.company.name}`,
    template: `%s | ${person.fullName}`,
  },
  description: site.metaDescription,
  applicationName: person.fullName,
  authors: [{ name: person.fullName }],
  creator: person.fullName,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    siteName: person.fullName,
    locale: "en_NG",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: PRESET_COLORS[site.themePreset].bg,
  colorScheme: site.themePreset === "midnight-brass" ? "dark" : "light",
};

/**
 * Runs before first paint: marks JS as available (animations may hide elements only
 * under .js) and opts into the preloader on the first visit of a session.
 */
const headScript = `(function(){var d=document.documentElement;d.classList.add("js");${
  flags.preloader
    ? `try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("${PRELOADER_KEY}")){d.classList.add("is-preloading");setTimeout(function(){d.classList.remove("is-preloading")},4000)}}catch(e){}`
    : ""
}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const style = site.brandAccent ? ({ "--accent": site.brandAccent } as CSSProperties) : undefined;
  return (
    <html
      lang="en-NG"
      data-theme={site.themePreset}
      style={style}
      className={`${displayFont.variable} ${textFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <div id="top" tabIndex={-1} className="outline-none" />
        <SkipLink />
        <SmoothScroll>
          <MenuProvider>
            <PageTransitionProvider labels={routeLabels()}>
              <Header />
              <MenuOverlay items={enabledNav} />
              <main id="main" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer />
              <WhatsAppButton />
            </PageTransitionProvider>
          </MenuProvider>
        </SmoothScroll>
        {flags.preloader ? <Preloader /> : null}
        {flags.cursor ? <CursorHost /> : null}
        {flags.grain ? <GrainOverlay /> : null}
        {process.env.NODE_ENV === "development" ? <PlaceholderHighlighter /> : null}
        <Analytics />
      </body>
    </html>
  );
}
