import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, Users, CreditCard, MenuSquare, 
  BarChart, Truck, Settings, User, LogOut, Menu as MenuIcon, X
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sidebarLinks = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/customers", label: "Customers", icon: Users },
    { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
    { href: "/admin/meal-plans", label: "Meal Plans", icon: MenuSquare },
    { href: "/admin/daily-menu", label: "Daily Menu", icon: MenuSquare },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart },
    { href: "/admin/delivery-settings", label: "Delivery", icon: Truck },
    { href: "/admin/system-settings", label: "Settings", icon: Settings },
    { href: "/admin/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="min-h-[100dvh] flex bg-[#1a1a1a] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r-4 border-white bg-black h-[100dvh] sticky top-0">
        <div className="p-6 border-b-4 border-white bg-primary text-black">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
            Annalakshmi
          </Link>
          <p className="text-sm font-bold mt-1">Admin Portal</p>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-4">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href || location.startsWith(link.href + "/");
              return (
                <Link key={link.href} href={link.href}>
                  <div className={`flex items-center gap-3 px-4 py-3 font-bold border-2 transition-all ${
                    isActive 
                      ? "bg-primary text-black border-white shadow-[4px_4px_0px_0px_#fff] translate-x-[-2px] translate-y-[-2px]" 
                      : "border-transparent hover:border-white/30 text-white"
                  }`}>
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="p-4 border-t-4 border-white">
          <Button variant="outline" className="w-full neo-btn rounded-none font-bold gap-2 bg-black text-white hover:bg-white hover:text-black border-white" onClick={() => window.location.href = '/'}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0 bg-[#f4f4f4] text-black">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b-4 border-black bg-primary sticky top-0 z-40">
          <div className="font-serif text-xl font-bold text-black tracking-tight">
            Admin Portal
          </div>
          <Button variant="ghost" size="icon" className="border-2 border-black bg-white rounded-none p-1" onClick={() => setIsMobileMenuOpen(true)}>
            <MenuIcon className="h-6 w-6 text-black" />
          </Button>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          {children}
        </div>
      </main>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black text-white flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-b-4 border-white bg-primary text-black">
              <span className="font-serif text-xl font-bold">Admin Menu</span>
              <Button variant="ghost" size="icon" className="rounded-none border-2 border-black bg-white" onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6 text-black" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {sidebarLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="p-4 border-2 border-white font-bold text-lg bg-[#222] active:translate-x-1 active:translate-y-1 transition-transform flex items-center gap-4">
                      <Icon className="h-6 w-6" />
                      {link.label}
                    </div>
                  </Link>
                );
              })}
              <div 
                className="p-4 border-2 border-white font-bold text-lg bg-red-900 active:translate-x-1 active:translate-y-1 transition-transform flex items-center gap-4 mt-4 cursor-pointer"
                onClick={() => window.location.href = '/'}
              >
                <LogOut className="h-6 w-6" />
                Logout
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
