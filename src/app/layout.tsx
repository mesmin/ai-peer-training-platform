import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from '@/components/layout/header'
import { AuthProvider } from '@/contexts/auth-context'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Peer Training - Learn AI from Industry Experts",
  description: "Connect with AI professionals in your field for personalized learning sessions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Header />
          <main>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
