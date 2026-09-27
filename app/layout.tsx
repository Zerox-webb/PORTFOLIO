import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Preloader from '@/components/Preloader';
import SmoothScrollWrapper from '@/components/SmoothScrollWrapper';
import CustomCursor from '@/components/CustomCursor';

export const viewport: Viewport = {
  themeColor: '#030712',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://karankumarmotton.dev'),
  title: 'Karan Kumar Motton | AI/ML & Generative AI Engineer',
  description: 'Portfolio of Karan Kumar Motton, a B.Tech IT graduate specializing in Machine Learning, Generative AI, RAG pipelines, and full-stack LLM applications.',
  keywords: [
    'AI',
    'ML',
    'Generative AI',
    'LLM',
    'RAG',
    'Python',
    'Machine Learning',
    'Data Science',
    'Data Analyst',
    'Developer',
    'Portfolio',
    'Karan Kumar Motton',
    'Rayat Bahra'
  ],
  authors: [{ name: 'Karan Kumar Motton', url: 'https://github.com/Zerox-webb' }],
  creator: 'Karan Kumar Motton',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Karan Kumar Motton | AI/ML & Generative AI Engineer',
    description: 'Portfolio of Karan Kumar Motton, specializing in Machine Learning, Generative AI, RAG pipelines, and full-stack LLM applications.',
    url: 'https://karankumarmotton.dev',
    siteName: 'Karan Kumar Motton Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karan Kumar Motton | AI/ML & Generative AI Engineer',
    description: 'Portfolio of Karan Kumar Motton, specializing in Machine Learning, Generative AI, RAG pipelines, and full-stack LLM applications.',
    creator: '@Zerox-webb',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Karan Kumar Motton',
    jobTitle: 'AI/ML & Generative AI Engineer',
    url: 'https://karankumarmotton.dev',
    sameAs: [
      'https://www.linkedin.com/in/karankumarmotton77',
      'https://github.com/Zerox-webb',
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Rayat Bahra Group Of Institutes, Hoshiarpur',
    },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Python',
      'LangChain',
      'Llama 3',
      'Data Science',
      'Data Analytics',
    ],
  };

  return (
    <html lang="en" className="scroll-smooth relative">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="font-sans antialiased relative bg-bg-primary text-text-primary selection:bg-accent-cyan/30 selection:text-white"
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
