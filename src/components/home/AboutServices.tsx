"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldIcon, LightbulbIcon, FactoryIcon, Truck, Headset, Wrench } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/lib/data/homepage";

const IconMap: Record<string, any> = {
  Shield: ShieldIcon,
  Truck: Truck,
  Headset: Headset,
  Wrench: Wrench,
  Factory: FactoryIcon,
  Lightbulb: LightbulbIcon,
};

interface AboutServicesProps {
  services: ServiceItem[];
}

export function AboutServices({ services }: AboutServicesProps) {
  return (
    <section className="py-24 bg-slate-900 overflow-hidden relative">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-orange-500/5 rounded-bl-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-tr-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* About Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Về Diên Hồng</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Tiên phong kiến tạo <br />
                <span className="text-slate-400">quy chuẩn công nghiệp</span>
              </h3>
            </div>
            
            <p className="text-slate-400 text-lg leading-relaxed">
              Thành lập từ khát vọng mang đến các giải pháp về thiết bị công nghiệp an toàn, tiết kiệm và hiện đại nhất. Diên Hồng tự hào là đối tác chiến lược của hàng trăm dự án trải dài trên toàn quốc.
            </p>

            <ul className="space-y-4">
              {[
                "Chất lượng vượt trội, đạt chuẩn quốc tế.",
                "Đội ngũ kỹ sư tận tâm, nhiệt huyết.",
                "Giải pháp toàn diện: từ tư vấn, thiết kế đến thi công."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange-500 shrink-0" />
                  <span className="text-slate-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" asChild className="border-orange-500 text-orange-500 hover:bg-orange-500/10 h-12 px-6">
              <Link href="/about" className="flex items-center gap-2">
                Xem Thêm <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Services Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            {services.map((service, index) => {
              const IconComponent = IconMap[service.icon_name || ""] || FactoryIcon;
              const isLarge = index === 2; // Make the third one span 2 columns based on original design
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 * (index + 1) }}
                  className={
                    isLarge
                      ? "sm:col-span-2 bg-gradient-to-br from-orange-600/20 to-slate-900 border border-orange-500/30 p-8 rounded-3xl flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden group"
                      : `bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-700/50 flex flex-col items-start gap-4 hover:border-orange-500/40 transition-colors ${index === 1 ? 'mt-0 sm:mt-12' : ''}`
                  }
                >
                  {isLarge && (
                    <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl group-hover:bg-orange-500/30 transition-colors" />
                  )}
                  
                  <div className={`p-3 rounded-xl shrink-0 z-10 w-fit ${isLarge ? 'bg-orange-500 text-white' : index % 2 === 0 ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'}`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  
                  <div className={isLarge ? "z-10 text-center sm:text-left" : ""}>
                    <h4 className={`text-xl font-bold text-white ${isLarge ? 'mb-2' : ''}`}>{service.title}</h4>
                    <p className={`text-slate-400 leading-relaxed ${isLarge ? 'text-sm md:text-base mb-4 text-slate-300' : 'text-sm'}`}>
                      {service.description}
                    </p>
                    {isLarge && (
                      <Link href="/services" className="text-orange-400 font-medium hover:text-orange-300 flex items-center justify-center sm:justify-start gap-2">
                        Tìm hiểu chi tiết <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
