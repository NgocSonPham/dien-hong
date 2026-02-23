"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/data/settings";

const navLinks = [
  { name: "Sản phẩm", href: "/products" },
  { name: "Dịch vụ", href: "/services" },
  { name: "Về chúng tôi", href: "/about" },
  { name: "Liên hệ", href: "/contact" },
];

interface HeaderProps {
  settings: SiteSettings | null;
}

export function Header({ settings }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 border-b border-transparent ${
        isScrolled
          ? "bg-slate-900/80 backdrop-blur-md border-slate-800 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center gap-2 group">
              {settings?.logo_url ? (
                <img src={settings.logo_url} alt={settings.company_name} className="h-8 max-w-full object-contain" />
              ) : (
                <div className="bg-orange-500 p-2 rounded-lg group-hover:bg-orange-400 transition-colors">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
              )}
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                {settings?.company_name || "Diên Hồng"}
              </span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex flex-1 justify-center gap-8">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  className="text-sm font-medium text-slate-300 hover:text-orange-400 transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="outline"
              className="hidden lg:flex border-orange-500/50 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300"
            >
              Nhận báo giá
            </Button>
            <Button className="hidden md:flex bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-500/20">
              <span className="hidden xl:inline mr-1">Gọi</span> {settings?.phone_primary || "Tư vấn ngay"}
            </Button>

            <button
              className="md:hidden text-slate-300 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-slate-300 hover:text-orange-400 font-medium text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Button className="w-full bg-orange-600 hover:bg-orange-500">
                  Gọi ngay: {settings?.phone_primary || "Tư vấn"}
                </Button>
                <Button variant="outline" className="w-full border-slate-700 text-slate-300">
                  Nhận báo giá
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
