import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '../../components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FutbolMon - Captura Jugadores de Fútbol',
  description: 'Un juego tipo Pokémon con jugadores de fútbol',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-black`}>
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">{children}</div>
          <Navigation />
        </div>
      </body>
    </html>
  );
}