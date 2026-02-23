import Link from "next/link";
import { Lightbulb, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Youtube } from "lucide-react";
import type { SiteSettings } from "@/lib/data/settings";
import { supabase } from "@/lib/supabase/client";

interface FooterProps {
  settings: SiteSettings | null;
}

export async function Footer({ settings }: FooterProps) {
  // Fetch a few categories for the footer links dynamically
  const { data: categories } = await supabase
    .from("categories")
    .select("name, slug")
    .limit(5);

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-slate-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              {settings?.logo_url ? (
                <img src={settings.logo_url} alt={settings.company_name} className="h-6 max-w-full object-contain" />
              ) : (
                <div className="bg-orange-500 p-1.5 rounded-md group-hover:bg-orange-400 transition-colors">
                  <Lightbulb className="h-5 w-5 text-white" />
                </div>
              )}
              <span className="text-xl font-bold text-white">{settings?.company_name || "Diên Hồng"}</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {settings?.footer_description || "Nhà cung cấp hàng đầu các giải pháp thiết bị công nghiệp, đèn sân vườn, hệ thống an ninh và vật liệu kim khí chất lượng cao tại Việt Nam."}
            </p>
            <div className="flex gap-4 pt-2">
              {settings?.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-orange-400 transition-colors"><Facebook className="h-5 w-5" /></a>
              )}
              {settings?.youtube_url && (
                <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-orange-400 transition-colors"><Youtube className="h-5 w-5" /></a>
              )}
              <a href="#" className="text-slate-500 hover:text-orange-400 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-500 hover:text-orange-400 transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 border-b border-slate-800 pb-2 inline-block">Liên kết nhanh</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-orange-400 transition-colors text-sm">Về chúng tôi</Link></li>
              <li><Link href="/products" className="hover:text-orange-400 transition-colors text-sm">Danh mục sản phẩm</Link></li>
              <li><Link href="/services" className="hover:text-orange-400 transition-colors text-sm">Dịch vụ bảo hành</Link></li>
              <li><Link href="/blog" className="hover:text-orange-400 transition-colors text-sm">Tin tức & Sự kiện</Link></li>
              <li><Link href="/contact" className="hover:text-orange-400 transition-colors text-sm">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4 border-b border-slate-800 pb-2 inline-block">Sản phẩm chính</h3>
            <ul className="space-y-3">
              {categories && categories.length > 0 ? (
                categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/products/category/${cat.slug}`} className="hover:text-orange-400 transition-colors text-sm">
                      {cat.name}
                    </Link>
                  </li>
                ))
              ) : (
                <li><span className="text-sm text-slate-500">Đang cập nhật...</span></li>
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 border-b border-slate-800 pb-2 inline-block">Thông tin liên hệ</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-sm">{settings?.address || "123 Đường Công Nghiệp, Khu Công Nghệ Cao, TP. Hồ Chí Minh"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="text-sm cursor-pointer hover:text-white transition-colors">
                  {settings?.phone_primary || "0909 123 456"}
                  {settings?.phone_secondary && ` - ${settings.phone_secondary}`}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="text-sm cursor-pointer hover:text-white transition-colors">{settings?.email || "info@dienhong.vn"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-slate-900 text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
          <p>&copy; {new Date().getFullYear()} {settings?.company_name || "Công ty TNHH Diên Hồng"}. Bản quyền thuộc về tác giả.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-slate-300">Chính sách bảo mật</Link>
            <Link href="/terms" className="hover:text-slate-300">Điều khoản sử dụng</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
