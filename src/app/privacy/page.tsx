import { ShieldAlert } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-8">
           <div className="p-4 bg-orange-500/10 text-orange-500 rounded-2xl">
              <ShieldAlert className="w-8 h-8" />
           </div>
           <div>
             <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">Chính Sách Bảo Mật</h1>
             <p className="text-slate-400">Cập nhật lần cuối: Tháng 10, 2023</p>
           </div>
        </div>

        <div className="prose prose-invert prose-lg prose-slate max-w-none">
          <p>
            Chào mừng bạn đến với website của Công ty TNHH Diên Hồng. Việc bảo vệ dữ liệu cá nhân của bạn là điều hết sức quan trọng đối với chúng tôi.
            Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng, tiết lộ và bảo vệ thông tin của bạn khi truy cập trang web.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">1. Thu thập thông tin</h2>
          <p>
            Chúng tôi có thể thu thập thông tin cá nhân từ bạn theo nhiều cách khác nhau, bao gồm:
            khi bạn điền vào biểu mẫu liên hệ, đăng ký nhận bản tin, hoặc tương tác với các tính năng trên website.
            Thông tin thu thập có thể bao gồm Tên, Email, Số điện thoại và Địa chỉ.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">2. Sử dụng thông tin</h2>
          <p>
            Thông tin thu thập được sẽ được Diên Hồng sử dụng để:
          </p>
          <ul>
            <li>Cung cấp báo giá và phản hồi các thắc mắc chuyên môn kỹ thuật.</li>
            <li>Cá nhân hóa trải nghiệm người dùng trên hệ thống website của chúng tôi.</li>
            <li>Gửi email định kỳ về tin tức công ty, sản phẩm mới, cập nhật dịch vụ khi bạn đã đồng ý nhận.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">3. Bảo vệ thông tin của bạn</h2>
          <p>
            Chúng tôi áp dụng nhiều biện pháp bảo mật hiện đại nhằm duy trì sự an toàn cho thông tin cá nhân của bạn.
            Mọi cấu hình lưu trữ đều tuân thủ các quy tắc mã hóa cao nhất (SSL/TLS) do các bên thứ ba như Supabase và Vercel quản lý và vận hành.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">4. Cookie</h2>
          <p>
            Trang web của chúng tôi không sử dụng cookies dùng cho mục đích theo dõi (tracking) dữ liệu xâm phạm. 
            Các cookies lưu trữ chủ yếu giúp trang web hoạt động ổn định và tối ưu bộ nhớ cache để bạn tải trang nhanh hơn trong lần sau.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">5. Liên hệ với chúng tôi</h2>
          <p>
            Nếu bạn có bất kỳ câu hỏi nào về chính sách này, vui lòng gửi email cho phòng hỗ trợ của chúng tôi tại <a href="mailto:info@dienhong.vn" className="text-orange-500 hover:text-orange-400">info@dienhong.vn</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
