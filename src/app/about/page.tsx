import { ShieldCheck, Target, Users, Zap, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1541888081622-3ad3663dc366?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl pt-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Về <span className="text-orange-500">Diên Hồng</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
            Hơn một thập kỷ tiên phong trong lĩnh vực cung cấp thiết bị công nghiệp, 
            chiếu sáng sân vườn và hệ thống an ninh chất lượng cao tại Việt Nam.
          </p>
        </div>
      </section>

      {/* Tầm nhìn & Sứ mệnh */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl group-hover:bg-orange-600/20 transition-all" />
              <Target className="h-10 w-10 text-orange-500 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Tầm nhìn</h3>
              <p className="text-slate-400 leading-relaxed">
                Trở thành biểu tượng niềm tin hàng đầu Việt Nam về sản phẩm thiết bị công nghiệp và giải pháp chiếu sáng. 
                Chúng tôi không ngừng đổi mới để mang đến giá trị đích thực, góp phần kiến tạo hạ tầng đô thị hiện đại và bền vững.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl group-hover:bg-blue-600/20 transition-all" />
              <Zap className="h-10 w-10 text-blue-500 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Sứ mệnh</h3>
              <p className="text-slate-400 leading-relaxed">
                Cung cấp các sản phẩm chuẩn quốc tế, an toàn, tối ưu chi phí và tiết kiệm năng lượng. 
                Diên Hồng cam kết đồng hành cùng sự phát triển của đối tác, mang lại sự tin cậy tuyệt đối trong từng dự án lớn nhỏ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Giá trị cốt lõi */}
      <section className="py-16 bg-slate-900/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Giá Trị Cốt Lõi</h2>
            <p className="text-slate-400">Những nguyên tắc định hình văn hoá và con người Diên Hồng.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { title: "Chất lượng", icon: ShieldCheck, desc: "Sản phẩm đạt chứng nhận, độ bền cao." },
              { title: "Tận tâm", icon: Users, desc: "Dịch vụ hậu mãi chu đáo, hỗ trợ 24/7." },
              { title: "Uy tín", icon: CheckCircle2, desc: "Bảo đảm tiến độ, cam kết với mọi đối tác." }
            ].map((val, idx) => (
              <div key={idx} className="bg-slate-950 p-8 rounded-2xl border border-slate-800 text-center hover:border-orange-500/50 transition-colors">
                <div className="mx-auto w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 text-orange-500">
                  <val.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold text-white mb-3">{val.title}</h4>
                <p className="text-slate-400">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thông tin thêm */}
      <section className="py-20">
         <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <h2 className="text-3xl font-bold text-white mb-8 border-b border-slate-800 pb-4">Câu chuyện của chúng tôi</h2>
            <div className="prose prose-invert prose-lg text-slate-400 max-w-none">
              <p>
                Được thành lập bởi đội ngũ kỹ sư tâm huyết, Diên Hồng khởi đầu từ một nhà phân phối nhỏ các mặt hàng kim khí và đèn LED. 
                Trải qua quá trình phấn đấu không ngừng, chúng tôi đã vinh dự trở thành đối tác chiến lược hệ thống an ninh và chiếu sáng 
                đường phố cho nhiều dự án trọng điểm trên toàn quốc.
              </p>
              <p>
                Với phương châm <strong>"Chất lượng xây niềm tin"</strong>, chúng tôi luôn theo sát từng yêu cầu khắt khe nhất của các nhà thầu, 
                đảm bảo vật tư xuất xưởng đúng tiêu chuẩn bản vẽ thiết kế nhằm đem lại công trình bền vững qua thời gian.
              </p>
            </div>
         </div>
      </section>
      
    </div>
  );
}
