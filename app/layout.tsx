import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GlobalNavbar from "@/components/global-navbar";
import GlobalFooter from "@/components/global-footer";
import { ThemeProvider } from "@/components/theme-provider";

// Runs synchronously during HTML parse — prevents flash of wrong theme on reload
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('zl-theme');if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zyverra Labs — AI Proposal Generator",
  description:
    "Generate complete, client-ready business proposals in seconds using AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Anti-FOUC: set dark class before any paint */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <ThemeProvider>
          <GlobalNavbar />
          <div className="flex flex-1 flex-col">
            {children}
          </div>
          <GlobalFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
