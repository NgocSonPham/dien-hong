import type { Metadata, ResolvingMetadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSiteSettings } from "@/lib/data/settings";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(
  parent: ResolvingMetadata
): Promise<Metadata> {
  const settings = await getSiteSettings();
  
  return {
    title: `${settings?.company_name || 'Diên Hồng'} | Thiết Bị Công Nghiệp & Chiếu Sáng Chuyên Nghiệp`,
    description: settings?.footer_description || "Nhà cung cấp giải pháp thiết bị công nghiệp, đèn sân vườn, hệ thống an ninh và vật liệu kim khí uy tín hàng đầu.",
    icons: {
      icon: settings?.logo_url || undefined,
    }
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="vi" className="dark">
      <body
        className={`${inter.className} antialiased bg-slate-950 text-slate-50 min-h-screen flex flex-col`}
      >
        <Header settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
