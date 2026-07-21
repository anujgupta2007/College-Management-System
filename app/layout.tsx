import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { NoticeProvider } from "@/context/NoticeContext";
import { EventProvider } from "@/context/EventContext";
import { ComplaintProvider } from "@/context/ComplaintContext";

import { Toaster } from "react-hot-toast";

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
                <Toaster 
                  position="top-right" 
                  toastOptions={{
                    style: {
                      background: '#18181b',
                      color: '#fff',
                      borderRadius: '16px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      fontSize: '14px',
                      fontWeight: '600',
                      padding: '12px 18px',
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)'
                    },
                  }}
                />
              </ComplaintProvider>
            </NoticeProvider>
          </EventProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
