"use client";

import { motion } from "framer-motion";
import { Newspaper, BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center pt-24 pb-16 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl mx-auto bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 md:p-16 shadow-2xl"
        >
          <div className="w-20 h-20 mx-auto bg-orange-500/10 rounded-2xl flex items-center justify-center mb-8">
            <Newspaper className="w-10 h-10 text-orange-500" />
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Tin Tức & <span className="text-orange-500">Sự Kiện</span>
          </h1>
          
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            Hệ thống Blog đang trong quá trình nâng cấp để mang đến cho bạn những thông tin cập nhật 
            mới nhất về ngành thiết bị công nghiệp và an ninh mạng. 
            <br className="hidden md:block" />
             Tính năng này sẽ sớm ra mắt!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white font-semibold">
               <BellRing className="w-4 h-4 mr-2" /> Nhận thông báo sau
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-slate-700 bg-slate-950/50 text-slate-300 hover:bg-slate-800 hover:text-white">
              <Link href="/">Quay lại Trang Chủ</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
