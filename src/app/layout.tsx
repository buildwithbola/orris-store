import type { Metadata } from "next";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./globals.css";
import { StoreProvider } from "@/context/StoreProvider";
import { OrrisPreloader } from "@/components/OrrisPreloader";
import { OrrisTextChoreographer } from "@/components/TextMotion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ClientShellOverlays } from "@/components/ClientShellOverlays";
import { HelpWidget } from "@/components/HelpWidget";

export const metadata: Metadata = {
  title: "ORRIS: Fine Fragrance and Home Scent",
  description:
    "Small-batch eau de parfum, 2 ml try-first discovery vials, and stoneware home scent bottled between Paris and Grasse.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8F4] text-[#12100E] antialiased">
        <StoreProvider>
          <OrrisPreloader />
          <OrrisTextChoreographer />
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <ClientShellOverlays />
          <HelpWidget />
        </StoreProvider>
      </body>
    </html>
  );
}
