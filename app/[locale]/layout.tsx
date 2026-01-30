import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../i18n/routing';
import "../globals.css";
import Navigation from "../../components/Navigation";
import LanguageToggle from "../../components/LanguageToggle";
import ClientLayout from "../../components/ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sharif Osman Hadi - In Loving Memory",
  description: "A digital monument honoring Sharif Osman Hadi - Voice of Resistance, Legacy of Courage (1993-2025)",
  keywords: "memorial, tribute, legacy, courage, resistance, Bangladesh, activism",
  openGraph: {
    title: "Sharif Osman Hadi - Memorial",
    description: "In loving memory of a voice that changed a nation",
    type: "website",
  },
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
 
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}>
        <NextIntlClientProvider messages={messages}>
          <ClientLayout>
            <Navigation />
            <LanguageToggle />
            {children}
          </ClientLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}