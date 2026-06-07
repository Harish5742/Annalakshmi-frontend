import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { weeklyMenu, notifications } from "@/lib/mock-data";
import { Truck, Calendar, Bell, Settings, ChefHat, CreditCard } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

export default function CustomerDashboard() {
  const todayMeals = weeklyMenu.Monday;

  return (
    <CustomerLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="bg-primary border-4 border-black p-6 shadow-[6px_6px_0px_0px_#000]">
            <h1 className="text-3xl font-bold uppercase">Good Morning, Murugan!</h1>
            <p className="font-medium mt-1">Your lunch is being prepared. Estimated delivery: 12:30 PM</p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Plan", value: "Standard", icon: CreditCard, color: "#FFF5E1" },
            { label: "Next Billing", value: "Jul 1", icon: Calendar, color: "#E8F5E9" },
            { label: "Meals This Month", value: "42", icon: ChefHat, color: "#E3F2FD" },
            { label: "Total Saved", value: "₹890", icon: Settings, color: "#FCE4EC" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}
                className="neo-card p-5 border-2 border-black" style={{ backgroundColor: stat.color }}>
                <Icon className="h-5 w-5 mb-3 text-black" />
                <div className="text-2xl font-black">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Today's Menu */}
          <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
              <span className="font-bold uppercase tracking-widest text-sm">Today's Menu</span>
              <Link href="/customer/menu"><span className="text-xs font-bold text-primary hover:underline">Full Week</span></Link>
            </div>
            <div className="divide-y-2 divide-black">
              {(["breakfast", "lunch", "dinner"] as const).map((type) => {
                const meal = todayMeals[type];
                return (
                  <div key={type} className="px-6 py-4 flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{type}</p>
                      <p className="font-bold text-base mt-0.5">{meal.name}</p>
                      <p className="text-xs font-medium text-primary">{meal.tamilName}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 border-2 border-black ${meal.isVeg ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                      {meal.isVeg ? "Veg" : "Non-Veg"}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Delivery Status */}
          <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
              <span className="font-bold uppercase tracking-widest text-sm">Delivery Status</span>
              <Link href="/customer/delivery"><span className="text-xs font-bold text-primary hover:underline">Details</span></Link>
            </div>
            <div className="p-6 space-y-5">
              {[
                { label: "Order Received", done: true },
                { label: "Preparing Your Meal", done: true },
                { label: "Packed & Ready", done: true },
                { label: "Out for Delivery", done: false },
                { label: "Delivered", done: false },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-black text-sm flex-shrink-0 ${step.done ? "bg-secondary text-white" : "bg-white"}`}>
                    {step.done ? "✓" : i + 1}
                  </div>
                  <span className={`font-bold ${step.done ? "" : "text-muted-foreground"}`}>{step.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Notifications */}
          <motion.div custom={6} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
              <span className="font-bold uppercase tracking-widest text-sm">Notifications</span>
              <Link href="/customer/notifications"><span className="text-xs font-bold text-primary hover:underline">All</span></Link>
            </div>
            <div className="divide-y-2 divide-black">
              {notifications.slice(0, 3).map((n) => (
                <div key={n.id} className={`px-5 py-4 ${!n.read ? "bg-primary/10" : ""}`}>
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-bold text-sm flex-1">{n.title}</p>
                    {!n.read && <div className="w-2 h-2 bg-primary border border-black rounded-full mt-1 flex-shrink-0" />}
                  </div>
                  <p className="text-xs font-medium text-muted-foreground mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4">
              <span className="font-bold uppercase tracking-widest text-sm">Quick Actions</span>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {[
                { label: "Track Delivery", href: "/customer/delivery", icon: Truck, bg: "#FFF5E1" },
                { label: "View Menu", href: "/customer/menu", icon: ChefHat, bg: "#E8F5E9" },
                { label: "Manage Plan", href: "/customer/plans", icon: CreditCard, bg: "#E3F2FD" },
                { label: "Notifications", href: "/customer/notifications", icon: Bell, bg: "#FCE4EC" },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Link key={action.href} href={action.href}>
                    <div className="neo-card p-4 border-2 border-black text-center space-y-2 cursor-pointer active:translate-y-1 active:shadow-none" style={{ backgroundColor: action.bg }}>
                      <Icon className="h-6 w-6 mx-auto" />
                      <p className="font-bold text-xs uppercase tracking-wide">{action.label}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </CustomerLayout>
  );
}
