import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import { SessionProvider } from "next-auth/react";

const inter = Inter({ subsets: ["latin"] });


export const metadata: Metadata = {
  title: "sj Eccommerce",
  description: "Generated sj",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="">
        <SessionProvider>
        {children}
         <ToastContainer position="top-right" autoClose={3000} />
         </SessionProvider>
      </body>
    </html>
  );
}
