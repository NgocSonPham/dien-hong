import { supabase } from "@/lib/supabase/client";

export interface SiteSettings {
  id: string;
  company_name: string;
  logo_url: string | null;
  phone_primary: string | null;
  phone_secondary: string | null;
  email: string | null;
  address: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  footer_description: string | null;
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .single();

  if (error) {
    console.error("Error fetching site settings:", error);
    return null;
  }
  return data;
}
