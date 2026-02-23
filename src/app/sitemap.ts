import { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase/client";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://dienhong.vn";

  // Base routes
  const routes = ["", "/products", "/about", "/services", "/contact"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Fetch product categories and products for dynamic URLs
  try {
    const { data: categories } = await supabase.from("categories").select("slug, created_at");
    const { data: products } = await supabase.from("products").select("slug, created_at");

    const categoryRoutes = (categories || []).map((cat) => ({
      url: `${baseUrl}/products/category/${cat.slug}`,
      lastModified: cat.created_at,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    const productRoutes = (products || []).map((prod) => ({
      url: `${baseUrl}/products/${prod.slug}`,
      lastModified: prod.created_at,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

    return [...routes, ...categoryRoutes, ...productRoutes];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return routes;
  }
}
