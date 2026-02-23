import { Scale } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-8">
           <div className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl">
              <Scale className="w-8 h-8" />
           </div>
           <div>
             <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">Điều Khoản Sử Dụng</h1>
             <p className="text-slate-400">Cập nhật lần cuối: Tháng 10, 2023</p>
           </div>
        </div>

        <div className="prose prose-invert prose-lg prose-slate max-w-none">
          <p>
            Bằng việc truy cập vào website của Diên Hồng, bạn đồng ý tuân thủ những Điều Khoản Sử Dụng sau đây.
            Vui lòng đọc kỹ trước khi có bất cứ giao dịch hoặc tương tác chính thức nào với doanh nghiệp chúng tôi.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">1. Quyền sở hữu trí tuệ</h2>
          <p>
            Tất cả nội dung trên website này, bao gồm (nhưng không giới hạn) văn bản, đồ họa, logo, biểu tượng, hình ảnh, 
            và mã lệnh phần mềm, là tài sản của Công ty TNHH Diên Hồng và được bảo vệ bởi luật sở hữu trí tuệ của Việt Nam và quốc tế.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">2. Hạn chế sử dụng</h2>
          <p>
            Bạn không được phép sao chép, làm lại, phân phối, xuất bản, hiển thị, sửa đổi, 
            hoặc tạo các tác phẩm phái sinh từ bất kỳ nội dung nào trên trang web này mà không có sự đồng ý bằng văn bản của Diên Hồng.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">3. Quy định về Báo giá và Sản phẩm</h2>
          <p>
            Thông tin chi tiết và giá sản phẩm (nếu hiển thị) trên website có thể thay đổi mà không cần thông báo trước. 
            Để có được bản báo giá chính thức, pháp lý và cập nhật mới nhất phục vụ công tác đấu thầu, mua sắm dự án, 
            khách hàng vui lòng liên hệ trực tiếp Bộ phận Kinh doanh.
          </p>

          <h2 className="text-2xl font-semibold text-white mt-10 mb-4">4. Từ chối trách nhiệm</h2>
          <p>
            Diên Hồng không chịu trách nhiệm đối với bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên, hoặc mang tính hệ quả nào 
            phát sinh từ việc bạn sử dụng hoặc không thể sử dụng website này. Mọi thông số kỹ thuật đăng tải mang tính chất tham khảo
            tương đối và tuân theo catalog do chính hãng sản xuất quy định.
          </p>
        </div>
      </div>
    </div>
  );
}
