import { supabase } from "@/lib/supabase/client";
import { ProductCard, type Product } from "@/components/products/ProductCard";
import { PackageOpen, ChevronRight, Home } from "lucide-react";
import Link from "next/link";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

async function getCategoryAndProducts(slug: string) {
  // Fetch category details
  const { data: category, error: catError } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .limit(1)
    .single();

  if (catError || !category) {
    return { category: null, products: [] };
  }

  // Fetch products for this category
  const { data: products, error: prodError } = await supabase
    .from("products")
    .select("*, categories:categories(*)")
    .eq("category_id", category.id)
    .order("created_at", { ascending: false });

  if (prodError) {
    return { category, products: [] };
  }

  return { category, products };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category, products } = await getCategoryAndProducts(params.slug);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Không tìm thấy danh mục</h1>
        <p className="text-slate-400 mb-8">Danh mục bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
        <Link href="/products" className="text-orange-400 hover:text-orange-300 transition-colors">
          Quay lại trang sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Header */}
        <div className="mb-12">
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6 font-medium">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home className="h-4 w-4" />
              Trang chủ
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/products" className="hover:text-white transition-colors">
              Sản phẩm
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-orange-400">{category.name}</span>
          </nav>
          
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-lg text-slate-400 leading-relaxed border-l-2 border-orange-500 pl-4">
                {category.description}
              </p>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="pt-8 border-t border-slate-900">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold text-white">
              Sản phẩm thuộc danh mục <span className="text-orange-500">{category.name}</span>
            </h2>
            <span className="text-slate-400 bg-slate-900 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-800">
              {products.length} sản phẩm
            </span>
          </div>

          {products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800/50 border-dashed">
              <PackageOpen className="w-16 h-16 text-slate-600 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Chưa có sản phẩm</h3>
              <p className="text-slate-400 text-center max-w-md">
                Hiện tại danh mục này chưa có sản phẩm nào. Vui lòng quay lại sau hoặc liên hệ bộ phận kinh doanh để được tư vấn thêm.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
