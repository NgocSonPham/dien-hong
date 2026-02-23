"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Box, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import type { Banner } from "@/lib/data/homepage";

interface HeroProps {
  banners: Banner[];
}

export function Hero({ banners }: HeroProps) {
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  // Fallback to empty state if no banners are registered in DB
  if (!banners || banners.length === 0) {
    return (
      <div className="relative min-h-[90vh] flex flex-col items-center justify-center bg-slate-950 pt-20 text-slate-500">
        <p>No banners configured.</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950 pt-20">
      
      {/* Carousel Background layer */}
      <Carousel
        plugins={[plugin.current]}
        className="absolute inset-0 w-full h-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-[90vh] ml-0">
          {banners.map((slide, index) => (
            <CarouselItem key={slide.id} className="pl-0 relative min-w-full h-full">
               <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${slide.image_url})` }}>
                 <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px]" />
               </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Dynamic Background Accents */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[128px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[128px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10" />
      </div>

      {/* Foreground Content Carousel */}
      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 w-full mt-auto mt-20 md:mt-0">
        <Carousel
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          className="w-full max-w-4xl mx-auto"
          opts={{
            loop: true,
            watchDrag: false // Synced ideally, but simplest is letting them run identical configs
          }}
        >
          <CarouselContent>
            {banners.map((slide, index) => (
              <CarouselItem key={slide.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="space-y-8 text-center py-10"
                >
                  <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">{slide.title}</span>
                  </h1>

                  {slide.subtitle && (
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
                      {slide.subtitle}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                    <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 bg-orange-600 hover:bg-orange-500 text-white text-lg font-semibold shadow-[0_0_40px_-10px_rgba(234,88,12,0.5)] transition-all">
                      <Link href={slide.link_url || "/products"} className="flex items-center gap-2">
                        Khám phá <ArrowRight className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 border-slate-700 bg-slate-900/50 text-slate-300 hover:bg-slate-800 hover:text-white text-lg font-semibold">
                      <Link href="/contact">Liên hệ Tư vấn</Link>
                    </Button>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="absolute -left-12 lg:-left-24 bg-slate-900/50 border-slate-700 text-white hover:bg-orange-600 hover:text-white transition-colors" />
            <CarouselNext className="absolute -right-12 lg:-right-24 bg-slate-900/50 border-slate-700 text-white hover:bg-orange-600 hover:text-white transition-colors" />
          </div>
        </Carousel>
      </div>

       {/* Feature Highlights Static Overlay at bottom */}
       <div className="container relative z-20 mx-auto px-4 mt-auto pb-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {[
              { tag: "Chiếu sáng", title: "Thiết bị sân vườn & Đèn đường", icon: Box, desc: "Đa dạng chủng loại, siêu bền bỉ." },
              { tag: "An ninh", title: "Hệ thống Camera AI", icon: ShieldCheck, desc: "Giám sát thông minh 24/7." },
              { tag: "Kim khí", title: "Vật liệu tiêu chuẩn cao", icon: Zap, desc: "Đảm bảo kỹ thuật khắt khe nhất." },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 rounded-2xl text-left hover:border-orange-500/50 transition-colors"
              >
                <div className="bg-orange-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-orange-500" />
                </div>
                <div className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-2">{item.tag}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
       </div>

    </div>
  );
}

