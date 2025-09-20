
import { SessionProvider } from "next-auth/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <main 
      className="bg-[#fdfdf9]">
           <SessionProvider>
       <Navbar />
        {children}
        <Footer />
        </SessionProvider>
      </main>
  );
}