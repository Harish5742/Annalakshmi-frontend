import { Link, useLocation } from "wouter";
import { 
  Home, Menu, Calendar, User, LayoutDashboard, MapPin, 
  CreditCard, History, Truck, Bell, Settings, LogOut, Menu as MenuIcon, X
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CustomerLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sidebarLinks = [
    { href: "/customer/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/customer/subscription", label: "Active Subscription", icon: Calendar },
    { href: "/customer/menu", label: "Daily Menu", icon: Menu },
    { href: "/customer/delivery", label: "Delivery Status", icon: Truck },
    { href: "/customer/plans", label: "Change Plan", icon: CreditCard },
    { href: "/customer/history", label: "History", icon: History },
    { href: "/customer/notifications", label: "Notifications", icon: Bell },
    { href: "/customer/address", label: "Addresses", icon: MapPin },
    { href: "/customer/profile", label: "Profile", icon: User },
    { href: "/customer/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-[100dvh] flex bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r-4 border-black bg-card h-[100dvh] sticky top-0">
        <div className="p-6 border-b-4 border-black bg-primary">
          <Link href="/" className="font-serif text-2xl font-bold text-black tracking-tight">
            Annalakshmi
          </Link>
          <p className="text-sm font-bold mt-1">Customer Portal</p>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-4">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <div className={`flex items-center gap-3 px-4 py-3 font-bold border-2 transition-all ${
                    isActive 
                      ? "bg-secondary text-white border-black shadow-[4px_4px_0px_0px_#000] translate-x-[-2px] translate-y-[-2px]" 
                      : "border-transparent hover:border-black hover:bg-muted"
                  }`}>
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="p-4 border-t-4 border-black">
          <Button variant="outline" className="w-full neo-btn rounded-none font-bold gap-2 bg-red-100 hover:bg-red-200" onClick={() => window.location.href = '/'}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b-4 border-black bg-primary sticky top-0 z-40">
          <Link href="/" className="font-serif text-xl font-bold text-black tracking-tight">
            Annalakshmi
          </Link>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t-4 border-black bg-card p-2">
        <div className="flex justify-around items-center">
          <Link href="/customer/dashboard">
            <div className={`flex flex-col items-center p-2 ${location === "/customer/dashboard" ? "text-primary" : "text-black"}`}>
              <Home className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Home</span>
            </div>
          </Link>
          <Link href="/customer/menu">
            <div className={`flex flex-col items-center p-2 ${location === "/customer/menu" ? "text-primary" : "text-black"}`}>
              <Menu className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Menu</span>
            </div>
          </Link>
          <Link href="/customer/subscription">
            <div className={`flex flex-col items-center p-2 ${location === "/customer/subscription" ? "text-primary" : "text-black"}`}>
              <Calendar className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Sub</span>
            </div>
          </Link>
          <Link href="/customer/notifications">
            <div className={`flex flex-col items-center p-2 ${location === "/customer/notifications" ? "text-primary" : "text-black"}`}>
              <Bell className="h-6 w-6" />
              <span className="text-[10px] font-bold mt-1">Alerts</span>
            </div>
          </Link>
          <div 
            className="flex flex-col items-center p-2 cursor-pointer text-black"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <User className="h-6 w-6" />
            <span className="text-[10px] font-bold mt-1">More</span>
          </div>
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
            className="fixed inset-0 z-[60] bg-background border-t-4 border-black flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-b-4 border-black bg-primary">
              <span className="font-serif text-xl font-bold">Menu</span>
              <Button variant="ghost" size="icon" className="rounded-none border-2 border-black bg-white" onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {sidebarLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="p-4 border-2 border-black font-bold text-lg bg-card active:translate-y-1 transition-transform flex items-center gap-4">
                      <Icon className="h-6 w-6" />
                      {link.label}
                    </div>
                  </Link>
                );
              })}
              <div 
                className="p-4 border-2 border-black font-bold text-lg bg-red-100 active:translate-y-1 transition-transform flex items-center gap-4 mt-4 cursor-pointer"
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
