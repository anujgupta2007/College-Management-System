import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { NoticeProvider } from "@/context/NoticeContext";
import { EventProvider } from "@/context/EventContext";
import { ComplaintProvider } from "@/context/ComplaintContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "College Management System",
  description: "Management system for colleges",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-background text-foreground flex flex-col`}>
        <AuthProvider>
          <EventProvider>
            <NoticeProvider>
              <ComplaintProvider>
                <Navbar />
                <main className="flex-1">
                   {children}
                </main>
              </ComplaintProvider>
            </NoticeProvider>
          </EventProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
