import { Hero } from "@/components/home/Hero";
import { AboutServices } from "@/components/home/AboutServices";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { getActiveBanners, getActiveServices } from "@/lib/data/homepage";

export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  const [banners, services] = await Promise.all([
    getActiveBanners(),
    getActiveServices()
  ]);

  return (
    <>
      <Hero banners={banners} />
      <AboutServices services={services} />
      <FeaturedProducts />
    </>
  );
}
