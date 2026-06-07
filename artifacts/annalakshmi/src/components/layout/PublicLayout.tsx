import { Link, useLocation } from "wouter";
import { Menu, Home, Calendar, User, LayoutGrid, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/plans", label: "Plans" },
    { href: "/menu", label: "Menu" },
    { href: "/how-it-works", label: "How It Works" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col relative pb-16 md:pb-0">
      {/* Desktop Header */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-black bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-primary">Annalakshmi</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wide hover:text-primary transition-colors ${
                  location === link.href ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline" className="neo-btn rounded-none font-bold">Login</Button>
            </Link>
            <Link href="/register">
              <Button className="neo-btn rounded-none font-bold bg-primary text-black hover:bg-primary/90">Subscribe</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black bg-card py-12 px-4 mt-auto">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="font-serif text-2xl font-bold text-primary block mb-4">Annalakshmi</span>
            <p className="text-sm font-medium">Authentic home-style meals delivered daily in Erode, Tamil Nadu.</p>
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm font-medium hover:underline">About Us</Link></li>
              <li><Link href="/faq" className="text-sm font-medium hover:underline">FAQ</Link></li>
              <li><Link href="/contact" className="text-sm font-medium hover:underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-sm font-medium hover:underline">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-sm font-medium hover:underline">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Contact</h4>
            <p className="text-sm font-medium mb-1">Erode, Tamil Nadu</p>
            <p className="text-sm font-medium mb-1">support@annalakshmi.com</p>
            <p className="text-sm font-medium">+91 9876543210</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t-2 border-black bg-background p-2">
        <div className="flex justify-around items-center">
          <Link href="/">
            <div className={`flex flex-col items-center p-2 ${location === "/" ? "text-primary" : "text-black"}`}>
              <Home className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Home</span>
            </div>
          </Link>
          <Link href="/menu">
            <div className={`flex flex-col items-center p-2 ${location === "/menu" ? "text-primary" : "text-black"}`}>
              <Menu className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Menu</span>
            </div>
          </Link>
          <Link href="/plans">
            <div className={`flex flex-col items-center p-2 ${location === "/plans" ? "text-primary" : "text-black"}`}>
              <Calendar className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Plans</span>
            </div>
          </Link>
          <div 
            className="flex flex-col items-center p-2 cursor-pointer text-black"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <LayoutGrid className="h-6 w-6" />
            <span className="text-[10px] font-bold mt-1">More</span>
          </div>
          <Link href="/login">
            <div className={`flex flex-col items-center p-2 ${location === "/login" ? "text-primary" : "text-black"}`}>
              <User className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Profile</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background border-t-2 border-black flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-b-2 border-black">
              <span className="font-serif text-xl font-bold">Menu</span>
              <Button variant="ghost" size="icon" className="rounded-none border-2 border-black" onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6" />
              </Button>
            </div>
            <div className="p-4 flex flex-col gap-4">
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="p-4 border-2 border-black font-bold text-lg bg-card active:translate-y-1 transition-transform">About Us</div>
              </Link>
              <Link href="/how-it-works" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="p-4 border-2 border-black font-bold text-lg bg-card active:translate-y-1 transition-transform">How It Works</div>
              </Link>
              <Link href="/faq" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="p-4 border-2 border-black font-bold text-lg bg-card active:translate-y-1 transition-transform">FAQ</div>
              </Link>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="p-4 border-2 border-black font-bold text-lg bg-card active:translate-y-1 transition-transform">Contact</div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
