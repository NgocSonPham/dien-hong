import { supabase } from "@/lib/supabase/client";

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link_url: string | null;
  display_order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string | null;
  icon_name: string | null;
  display_order: number;
}

export async function getActiveBanners(): Promise<Banner[]> {
  const { data, error } = await supabase
    .from("banners")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching banners:", error);
    return [];
  }
  return data || [];
}

export async function getActiveServices(): Promise<ServiceItem[]> {
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching services:", error);
    return [];
  }
  return data || [];
}
