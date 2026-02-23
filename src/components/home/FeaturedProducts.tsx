import { supabase } from "@/lib/supabase/client";
import { ProductCard, type Product } from "@/components/products/ProductCard";
import { PackageOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

async function getFeaturedProductsGrouped() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*, categories(name, slug)")
    .eq("is_featured", true)
    .order("created_at", { ascending: false });
    
  if (error) {
    console.error("Error fetching homepage featured products:", error);
    return {};
  }

  // Group products by category name
  const groupedProducts: Record<string, Product[]> = {};
  
  (products || []).forEach((product: any) => {
    // Determine category name, fallback to 'Khác' if none
    const categoryName = product.categories?.name || "Khác";
    if (!groupedProducts[categoryName]) {
      groupedProducts[categoryName] = [];
    }
    // Only keep top 4 per category to avoid cluttering homepage
    if (groupedProducts[categoryName].length < 4) {
      groupedProducts[categoryName].push(product);
    }
  });

  return groupedProducts;
}

export async function FeaturedProducts() {
  const groupedProducts = await getFeaturedProductsGrouped();
  const categories = Object.keys(groupedProducts);

  if (categories.length === 0) {
    return null; // Return nothing if no featured products
  }

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-orange-400 text-sm font-medium mb-6">
              <PackageOpen className="h-4 w-4" />
              <span>Sản phẩm Nổi bật</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Giải Pháp <span className="text-orange-500">Tối Ưu</span>
            </h2>
            <p className="text-lg text-slate-400">
              Khám phá các dòng sản phẩm chất lượng cao được tin dùng nhất trong các dự án của Diên Hồng.
            </p>
          </div>
          <Button variant="outline" className="border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 self-start md:self-end asChild">
            <Link href="/products" className="flex items-center gap-2">
              Xem toàn bộ danh mục <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-20">
          {categories.map((categoryName) => (
            <div key={categoryName}>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                <h3 className="text-2xl font-semibold text-slate-200">{categoryName}</h3>
                {groupedProducts[categoryName][0]?.categories?.slug && (
                  <Link 
                    href={`/products/category/${groupedProducts[categoryName][0].categories?.slug}`}
                    className="text-sm font-medium text-orange-500 hover:text-orange-400 flex items-center gap-1 group"
                  >
                    Xem tất cả <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {groupedProducts[categoryName].map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
