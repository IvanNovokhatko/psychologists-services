import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import { AuthProvider } from "@/components/AuthProvider/AuthProvider";
import { cn } from "@/lib/utils";
import { Toaster } from 'react-hot-toast';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Psychologists.Services",
  description: "We help you to reveal your potential, overcome challenges and find a guide in your own life with the help of our experienced psychologists.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", inter.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <Header/>
          <main>
            {children}
            <Toaster position="top-left" />
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
