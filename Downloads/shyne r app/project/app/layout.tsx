import './globals.css';
import type { Metadata } from 'next';
import { Noto_Sans_Sinhala } from 'next/font/google';

const sinhala = Noto_Sans_Sinhala({ subsets: ['sinhala', 'latin'] });

export const metadata: Metadata = {
  title: 'DASS-21 Assessment',
  description: 'Depression, Anxiety and Stress Scale - 21 Items',
  openGraph: {
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={sinhala.className}>{children}</body>
    </html>
  );
}
