-- Create categories table
CREATE TABLE public.categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create products table
CREATE TABLE public.products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    features TEXT[], -- Array of strings for product features
    specifications JSONB, -- Key-value pairs for technical specs
    image_url TEXT,
    price DECIMAL(10, 2), -- Optional if they just show products without price
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access to products" ON public.products FOR SELECT USING (true);

-- Insert seed data
INSERT INTO public.categories (name, slug, description) VALUES 
('Thiết bị chiếu sáng sân vườn', 'thiet-bi-chieu-sang-san-vuon', 'Các loại đèn và hệ thống chiếu sáng chuyên dụng cho không gian sân vườn.'),
('Đèn đường', 'den-duong', 'Hệ thống đèn chiếu sáng đường phố cường độ cao, tiết kiệm năng lượng.'),
('Đèn trang trí', 'den-trang-tri', 'Các mẫu đèn trang trí nội ngoại thất hiện đại và sang trọng.'),
('Hệ thống an ninh', 'he-thong-an-ninh', 'Camera quan sát và hệ thống cảnh báo an ninh.'),
('Vật liệu kim khí', 'vat-lieu-kim-khi', 'Các sản phẩm và vật liệu kim khí công nghiệp.'),
('Thiết bị an toàn giao thông', 'thiet-bi-an-toan-giao-thong', 'Phụ kiện và thiết bị đảm bảo an toàn giao thông đường bộ.'),
('Thiết bị vệ sinh', 'thiet-bi-ve-sinh', 'Trang thiết bị vệ sinh công nghiệp và dân dụng.');

-- Assuming the IDs for brevity. In a real scenario, you'd fetch the UUIDs to insert.
-- We can add products in a generic way here by finding the category ID dynamically.
DO $$
DECLARE
    cat_san_vuon UUID;
    cat_an_ninh UUID;
BEGIN
    SELECT id INTO cat_san_vuon FROM public.categories WHERE slug = 'thiet-bi-chieu-sang-san-vuon';
    SELECT id INTO cat_an_ninh FROM public.categories WHERE slug = 'he-thong-an-ninh';

    INSERT INTO public.products (category_id, name, slug, description, is_featured, price) VALUES 
    (cat_san_vuon, 'Đèn Led Sân Vườn Cao Cấp', 'den-led-san-vuon-cao-cap', 'Đèn LED siêu sáng, chống nước IP65, phù hợp mọi không gian sân vườn.', true, 1500000),
    (cat_san_vuon, 'Cột Đèn Trang Trí Công Viên', 'cot-den-trang-tri-cong-vien', 'Cột đèn thiết kế tân cổ điển, chất liệu nhôm đúc nguyên khối.', true, 4500000),
    (cat_an_ninh, 'Camera AI Quan Sát 360', 'camera-ai-quan-sat-360', 'Camera thông minh tích hợp AI nhận diện khuôn mặt và cảnh báo chuyển động.', true, 3200000);
END $$;

-- Create site_settings table
CREATE TABLE public.site_settings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    company_name TEXT NOT NULL,
    logo_url TEXT,
    phone_primary TEXT,
    phone_secondary TEXT,
    email TEXT,
    address TEXT,
    facebook_url TEXT,
    youtube_url TEXT,
    footer_description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create banners table
CREATE TABLE public.banners (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT,
    image_url TEXT NOT NULL,
    link_url TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create services table
CREATE TABLE public.services (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    icon_name TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up RLS
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Allow public read access to banners" ON public.banners FOR SELECT USING (true);
CREATE POLICY "Allow public read access to services" ON public.services FOR SELECT USING (true);

-- Insert seed data for site_settings
INSERT INTO public.site_settings (company_name, phone_primary, email, address, facebook_url, youtube_url, footer_description) VALUES 
('Diên Hồng', '0909 123 456', 'contact@dienhong.vn', '123 Đường Công Nghiệp, TP. HCM', 'https://facebook.com', 'https://youtube.com', 'Diên Hồng là đối tác tin cậy cung cấp các giải pháp thiết bị công nghiệp, chiếu sáng, an ninh và xây dựng từ năm 2010. Cam kết chất lượng và dịch vụ hàng đầu.');

-- Insert seed data for banners
INSERT INTO public.banners (title, subtitle, image_url, display_order) VALUES 
('Thiết Bị Công Nghiệp Đỉnh Cao', 'Nâng tầm hiệu suất với các sản phẩm từ những nhà cung cấp hàng đầu thế giới.', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2940', 1),
('Hệ Thống Chiếu Sáng Chuyên Dụng', 'Giải pháp chiếu sáng an toàn và tiết kiệm năng lượng cho mọi công trình.', 'https://images.unsplash.com/photo-1542128962-9d50ad7bf014?auto=format&fit=crop&q=80&w=2940', 2),
('Bảo Đảm An Ninh Toàn Diện', 'Công nghệ giám sát hiện đại, bảo vệ tài sản 24/7.', 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=2940', 3);

-- Insert seed data for services
INSERT INTO public.services (title, description, icon_name, display_order) VALUES 
('Sản phẩm chính hãng', 'Nhập khẩu trực tiếp từ các thương hiệu lớn, có chứng nhận chất lượng và nguồn gốc xuất xứ rõ ràng.', 'Shield', 1),
('Giao hàng toàn quốc', 'Hệ thống vận chuyển chuyên nghiệp, đảm bảo hàng hóa đến tay khách hàng nhanh chóng và an toàn.', 'Truck', 2),
('Hỗ trợ kỹ thuật 24/7', 'Đội ngũ chuyên gia luôn sẵn sàng giải đáp thắc mắc và hỗ trợ xử lý sự cố mọi lúc mọi nơi.', 'Headset', 3),
('Bảo hành dài hạn', 'Chính sách bảo hành uy tín từ 12-36 tháng, mang lại sự an tâm tuyệt đối cho khách hàng.', 'Wrench', 4);
