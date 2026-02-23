import { supabase } from "@/lib/supabase/client";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Phone, ArrowLeft, Check, ShieldCheck, PackageOpen, Cpu } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { ProductDetailClient } from "./ClientPage";

type PageProps = {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
  const { data: product, error } = await supabase
    .from("products")
    .select("*, categories(name, slug)")
    .eq("slug", slug)
    .single();

  if (error || !product) {
    return null;
  }
  return product;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);
  
  if (!product) {
    return { title: 'Sản phẩm không tìm thấy' };
  }

  return {
    title: `${product.name} | Diên Hồng`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.substring(0, 160),
      images: product.image_url ? [{ url: product.image_url }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  // JSON-LD Structured Data for Product
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image_url ? [product.image_url] : [],
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: product.price || 0,
      priceCurrency: 'VND',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Diên Hồng',
      },
    },
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <Link href="/products" className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-500 transition-colors mb-10 text-sm font-medium">
          <ArrowLeft className="h-4 w-4" /> Về Danh Mục Sản Phẩm
        </Link>

        {/* Client component for animations */}
        <ProductDetailClient product={product} />

      </div>
    </div>
  );
}
