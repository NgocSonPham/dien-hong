import { getSiteSettings } from "@/lib/data/settings";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Liên hệ <span className="text-orange-500">Phòng Kinh Doanh</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Chúng tôi luôn sẵn sàng lắng nghe và cung cấp báo giá chi tiết, các hồ sơ năng lực 
            cùng giải pháp kỹ thuật phù hợp nhất cho dự án của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Thông tin liên hệ */}
          <div className="space-y-8">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-white mb-6">Thông tin trực tiếp</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Trụ sở chính</strong>
                    <span className="text-slate-400">{settings?.address || "Đang cập nhật địa chỉ"}</span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Hotline / Zalo</strong>
                    <span className="text-slate-400 text-lg font-medium">{settings?.phone_primary || "Đang cập nhật"}</span>
                    {settings?.phone_secondary && (
                      <span className="text-slate-500 block">Dự án: {settings.phone_secondary}</span>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Email hỗ trợ</strong>
                    <span className="text-slate-400">{settings?.email || "Đang cập nhật"}</span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Giờ làm việc</strong>
                    <span className="text-slate-400">Thứ 2 - Thứ 7: 08:00 AM - 17:30 PM</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Liên Hệ */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-white mb-6">Gửi yêu cầu báo giá</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Họ và tên *</label>
                  <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all" placeholder="Nhập tên của bạn" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Số điện thoại *</label>
                  <input type="tel" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all" placeholder="Nhập số điện thoại" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email</label>
                <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all" placeholder="Địa chỉ email (không bắt buộc)" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Nội dung yêu cầu *</label>
                <textarea rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all" placeholder="Liệt kê danh sách sản phẩm cần báo giá hoặc nội dung cần tư vấn..."></textarea>
              </div>

              <Button type="button" size="lg" className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold h-14 rounded-xl shadow-[0_0_30px_-5px_rgba(234,88,12,0.4)]">
                Gửi Yêu Cầu
              </Button>
              <p className="text-xs text-slate-500 text-center mt-4">
                Bằng việc gửi form, bạn đồng ý với chính sách bảo mật thông tin của chúng tôi.
              </p>
            </form>
          </div>
        </div>

        {/* Bản đồ tĩnh hoặc iframe Google Maps */}
        <div className="mt-16 bg-slate-900 border border-slate-800 rounded-3xl h-96 flex items-center justify-center overflow-hidden">
             {/* Replace with actual Google Maps embed iframe logically */}
            <div className="text-center text-slate-500">
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50 text-orange-500" />
              <p>Khu vực nhúng bản đồ Google Maps</p>
            </div>
        </div>
      </div>
    </div>
  );
}
