import type { Metadata, Viewport } from 'next';
import './globals.css';
import Provider from './lib/providers';
import { ColorModeScript } from '@chakra-ui/react';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Enterprise Suite',
  description:
    'Comprehensive business platform with e-commerce, analytics, and productivity tools',
  keywords:
    'business platform, e-commerce, analytics, dashboard, chat, kanban, calendar',
  authors: [{ name: 'Abdulazeez Muritador' }],
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        <ColorModeScript initialColorMode='dark' />
      </head>
      <body>
        <Provider initialColorMode='dark'>{children}</Provider>
      </body>
    </html>
  );
}
