import { getActiveServices } from "@/lib/data/homepage";
import { ShieldIcon, FactoryIcon, LightbulbIcon, ArrowRight, Truck, Headset, Wrench } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const IconMap: Record<string, any> = {
  Shield: ShieldIcon,
  Truck: Truck,
  Headset: Headset,
  Wrench: Wrench,
  Factory: FactoryIcon,
  Lightbulb: LightbulbIcon,
};

export default async function ServicesPage() {
  const services = await getActiveServices();

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 text-center mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Giải Pháp & <span className="text-orange-500">Dịch Vụ</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Chúng tôi tự hào cung cấp hệ sinh thái vật tư và giải pháp thi công toàn diện, 
            đảm bảo tiến độ và chất lượng vượt trội cho mọi công trình công nghiệp và dân dụng.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-12">
          {services.map((service, index) => {
            const IconComponent = IconMap[service.icon_name || ""] || FactoryIcon;
            const isEven = index % 2 === 0;

            return (
              <div 
                key={service.id} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 bg-slate-900/50 border border-slate-800 rounded-3xl p-8 lg:p-12 hover:border-orange-500/30 transition-colors`}
              >
                {/* Visual / Icon Placeholder */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-12 bg-slate-950 rounded-2xl border border-slate-800/80 shadow-inner relative overflow-hidden group">
                  <div className={`absolute inset-0 opacity-20 blur-3xl transition-all group-hover:opacity-40 ${isEven ? 'bg-orange-500' : 'bg-blue-500'}`} />
                  <IconComponent className={`w-32 h-32 ${isEven ? 'text-orange-500' : 'text-blue-500'} relative z-10 group-hover:scale-110 transition-transform duration-500`} />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-2 ${isEven ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'}`}>
                    <span className="text-xl font-bold">0{index + 1}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white">{service.title}</h2>
                  <p className="text-lg text-slate-400 leading-relaxed">
                    {service.description || "Nội dung chi tiết dịch vụ đang được cập nhật..."}
                  </p>
                  
                  <ul className="space-y-3 pt-2">
                     <li className="flex items-center gap-3 text-slate-300">
                        <div className={`w-2 h-2 rounded-full ${isEven ? 'bg-orange-500' : 'bg-blue-500'}`} />
                        Hỗ trợ tư vấn kỹ thuật chuyên sâu
                     </li>
                     <li className="flex items-center gap-3 text-slate-300">
                        <div className={`w-2 h-2 rounded-full ${isEven ? 'bg-orange-500' : 'bg-blue-500'}`} />
                        Sản phẩm đạt chuẩn chứng nhận ISO
                     </li>
                     <li className="flex items-center gap-3 text-slate-300">
                        <div className={`w-2 h-2 rounded-full ${isEven ? 'bg-orange-500' : 'bg-blue-500'}`} />
                        Bảo hành hậu mãi lên đến 24 tháng
                     </li>
                  </ul>

                  <div className="pt-6">
                    <Button asChild size="lg" className={`${isEven ? 'bg-orange-600 hover:bg-orange-500 shadow-orange-500/20' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-500/20'} text-white shadow-lg`}>
                      <Link href="/contact" className="flex items-center gap-2">
                        Nhận báo giá ngay <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
