import type { Metadata, Viewport } from "next";
import "./globals.css";

const APP_NAME = "24 Game";
const APP_DEFAULT_TITLE = "24 Game";
const APP_TITLE_TEMPLATE = "%s - PWA App";
const APP_DESCRIPTION = "24 game for fun and learning";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  description: APP_DESCRIPTION,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_DEFAULT_TITLE,
    // startUpImage: [],
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
  manifest: "/manifest.json",
};

// NOTE: theme-color is intentionally NOT set here. It's managed dynamically by
// the inline boot script below and by applyDarkMode(), because it must follow
// the in-app dark mode toggle (localStorage) rather than the OS color scheme.
// Letting Next emit media-query theme-color metas would (a) not match the
// toggle and (b) create duplicate <meta> nodes that the boot script then
// mutates pre-hydration, risking a hydration mismatch.
export const viewport: Viewport = {};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        {/* Single, script-controlled theme-color. suppressHydrationWarning
            because the boot script may flip its content before React hydrates. */}
        <meta name="theme-color" content="#ffffff" suppressHydrationWarning />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=localStorage.getItem("game-dark-mode");if(d==="true"){document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#36393f");}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
