import Link from "next/link";
import { PackageOpen } from "lucide-react";
import { Card, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number | null;
  image_url?: string | null;
  categories?: { name: string; slug: string } | null;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="bg-slate-900 overflow-hidden border-slate-800 flex flex-col h-full">
      {/* Image placeholder */}
      <div className="aspect-video bg-slate-800 relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
        <div className="absolute inset-0 flex items-center justify-center opacity-50 group-hover:scale-110 transition-transform duration-500">
          <PackageOpen className="h-16 w-16 text-slate-600" />
        </div>
      </div>
      
      <CardContent className="p-6 flex-1 flex flex-col relative z-20 -mt-6">
        <div className="text-xs text-orange-500 font-semibold uppercase tracking-wider mb-2">
          {product.categories?.name || "Sản phẩm"}
        </div>
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{product.name}</h3>
        <CardDescription className="text-slate-400 line-clamp-2 mb-4">
          {product.description}
        </CardDescription>
        
        <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-lg font-bold text-white">
            {product.price ? `${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}` : 'Liên hệ'}
          </span>
          <Button variant="ghost" className="text-orange-500 hover:text-orange-400 hover:bg-orange-500/10 asChild">
            <Link href={`/products/${product.slug}`}>Chi tiết</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
