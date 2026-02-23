"use client";

import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Check, ShieldCheck, Cpu } from "lucide-react";
import type { Product } from "@/components/products/ProductCard";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Image Side */}
        <motion.div 
          variants={itemVariants}
          className="bg-slate-950 p-8 lg:p-16 flex items-center justify-center relative min-h-[400px] border-b lg:border-b-0 lg:border-r border-slate-800"
        >
           {/* Pattern overlay */}
           <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
           
           <div className="relative w-full max-w-md aspect-square rounded-2xl flex items-center justify-center p-2 group">
              {/* Subtle animated glow border */}
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 via-transparent to-blue-500/20 rounded-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 blur" />
              <div className="absolute inset-0 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-0" />
              
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                {product.image_url ? (
                  <motion.img 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    src={product.image_url} 
                    alt={product.name} 
                    className="w-full h-full object-cover rounded-xl" 
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 text-slate-600 group-hover:text-slate-500 transition-colors">
                    <Cpu className="w-24 h-24 stroke-[1px] opacity-50" />
                    <span className="font-medium tracking-widest uppercase text-sm opacity-50">Sản phẩm chưa có ảnh chụp</span>
                  </div>
                )}
              </div>
           </div>
        </motion.div>

        {/* Content Side */}
        <div className="p-8 lg:p-14 flex flex-col justify-center relative">
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-orange-500 text-xs font-bold tracking-widest uppercase mb-4">
              {product.categories?.name || "Khác"}
            </div>
            
            <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-6 leading-[1.15] tracking-tight">
              {product.name}
            </h1>
            
            <div className="inline-block px-5 py-2 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 font-bold text-2xl lg:text-3xl tracking-tight">
              {product.price ? `${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}` : 'Giá: Liên hệ trực tiếp'}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="prose prose-invert prose-slate mb-10 max-w-none">
            <p className="text-slate-400 text-lg leading-[1.7] whitespace-pre-wrap">
              {product.description}
            </p>
          </motion.div>

          {/* Trust Badges */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 p-6 rounded-2xl bg-slate-950/50 border border-slate-800/50">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 mt-0.5">
                <Check className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-200">Hàng chính hãng</div>
                <div className="text-xs text-slate-500 mt-1">Cam kết chất lượng 100%</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 mt-0.5">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-200">Bảo hành 12-24T</div>
                <div className="text-xs text-slate-500 mt-1">Đổi trả lỗi nhà sản xuất</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-auto border-t border-slate-800 pt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button size="lg" className="w-full sm:flex-1 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold h-12 sm:h-14 text-sm sm:text-base shadow-[0_0_30px_-10px_rgba(234,88,12,0.4)] transition-all group rounded-xl">
              <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" /> Gọi 0909 123 456
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:flex-1 border-slate-700 bg-slate-950/50 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-600 h-12 sm:h-14 text-sm sm:text-base font-semibold transition-all rounded-xl">
              Yêu cầu báo giá sỉ
            </Button>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
