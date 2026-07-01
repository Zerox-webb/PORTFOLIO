import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Preloader from '@/components/Preloader';
import SmoothScrollWrapper from '@/components/SmoothScrollWrapper';
import CustomCursor from '@/components/CustomCursor';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Karan Kumar Motton | AI/ML & Generative AI Engineer',
  description: 'Portfolio of Karan Kumar Motton, a B.Tech IT graduate specializing in Machine Learning, Generative AI, RAG pipelines, and full-stack LLM applications.',
  keywords: 'AI, ML, Generative AI, LLM, RAG, Python, Developer, Portfolio, Karan Kumar Motton, Karan, Hoshiarpur, Rayat Bahra',
  authors: [{ name: 'Karan Kumar Motton' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased relative bg-bg-primary text-text-primary selection:bg-accent-cyan/30 selection:text-white`}
      >
        <ThemeProvider>
          <Preloader />
          <CustomCursor />
          <SmoothScrollWrapper />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
