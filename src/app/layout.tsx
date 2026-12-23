import type { Metadata } from 'next';
import { Newsreader, Archivo } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { unitNav } from '@/data/units';
import TouchPress from '@/components/layout/TouchPress';
import HashScroll from '@/components/layout/HashScroll';
import VisitCounter from '@/components/layout/VisitCounter';
import { CitationProvider } from '@/components/common/CitationContext';
import CitationModal from '@/components/common/CitationModal';
import { SITE_ORIGIN, socialMeta } from '@/lib/social';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-newsreader', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  ...socialMeta(
    'America Unwrapped',
    'Free U.S. history for high school students, told through the original records: the Vietnam War in 12 chapters, with a study guide for the unit test.',
    'home',
  ),
  title: {
    template: '%s | America Unwrapped',
    default: 'America Unwrapped',
  },
  description:
    'American history for high school students, told through the documents: the Vietnam War in 12 chapters, with a study guide for the unit test.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`h-full ${newsreader.variable} ${archivo.variable}`}>
      <head>
        {/* Applies a saved text size before the page paints, so it never jumps. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=localStorage.getItem('america-unwrapped:text-size');if(s==='large'||s==='larger')document.documentElement.dataset.text=s}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans antialiased">
        <CitationProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand focus:text-white focus:rounded-sm"
          >
            Skip to main content
          </a>

          <Header units={unitNav()} />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer />

          <CitationModal />
          <TouchPress />
          <HashScroll />
          <VisitCounter />
        </CitationProvider>
      </body>
    </html>
  );
}
