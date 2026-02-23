import { supabase } from "@/lib/supabase/client";
import Link from "next/link";
import { ArrowRight, PackageOpen } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductCard, type Product } from "@/components/products/ProductCard";

// This would typically be a server component fetching data at build time or request time
export const revalidate = 3600; // Revalidate every hour

async function getCategories() {
  const { data: categories, error } = await supabase
    .from("categories")
    .select("*")
    .order("name");
  
  if (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
  return categories || [];
}

async function getFeaturedProducts() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*, categories(name, slug)")
    .eq("is_featured", true)
    .limit(6);
    
  if (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
  return (products as Product[]) || [];
}

export default async function ProductsPage() {
  const categories = await getCategories();
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Danh mục <span className="text-orange-500">Sản phẩm</span>
          </h1>
          <p className="text-xl text-slate-400">
            Khám phá các giải pháp công nghiệp hàng đầu phục vụ chiếu sáng, an ninh và xây dựng.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mb-20">
          <h2 className="text-2xl font-semibold text-white mb-8 flex items-center gap-2">
            <PackageOpen className="h-6 w-6 text-orange-500" /> Nhóm thiết bị
          </h2>
          
          {categories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <Link key={cat.id} href={`/products/category/${cat.slug}`}>
                  <Card className="bg-slate-900 border-slate-800 hover:border-orange-500/50 transition-colors h-full flex flex-col group">
                    <CardHeader>
                      <CardTitle className="text-lg text-slate-200 group-hover:text-orange-400 transition-colors">{cat.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-sm text-slate-400 line-clamp-3">{cat.description}</p>
                    </CardContent>
                    <CardFooter>
                      <span className="text-orange-500 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        Xem chi tiết <ArrowRight className="h-4 w-4" />
                      </span>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
              Chưa có dữ liệu danh mục. (Hãy chạy file seed SQL trong Supabase).
            </div>
          )}
        </div>

        {/* Featured Products */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-8">Sản phẩm nổi bật</h2>
          
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
              Chưa có dữ liệu sản phẩm. (Hãy chạy file seed SQL trong Supabase).
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
