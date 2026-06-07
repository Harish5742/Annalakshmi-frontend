import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Truck, CheckCircle, Clock, ChefHat, Package } from "lucide-react";

const steps = [
  { icon: CheckCircle, label: "Order Received", time: "11:30 AM", done: true },
  { icon: ChefHat, label: "Preparing Your Meal", time: "11:45 AM", done: true },
  { icon: Package, label: "Packed & Ready", time: "12:10 PM", done: true },
  { icon: Truck, label: "Out for Delivery", time: "12:15 PM", done: false, active: true },
  { icon: CheckCircle, label: "Delivered", time: "~12:30 PM", done: false },
];

export default function DeliveryStatus() {
  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Delivery Status</h1>
          <p className="font-medium text-muted-foreground mt-1">Track your current meal delivery</p>
        </motion.div>

        {/* Live Status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-primary border-4 border-black p-6 shadow-[6px_6px_0px_0px_#000]">
          <div className="flex items-center gap-4">
            <motion.div animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <Truck className="h-10 w-10 text-black" />
            </motion.div>
            <div>
              <h2 className="text-2xl font-bold text-black">Your Lunch is On the Way!</h2>
              <p className="font-medium text-black">Estimated arrival: 12:25 – 12:35 PM</p>
            </div>
          </div>
        </motion.div>

        {/* Tracker */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card p-8 space-y-2">
          <h3 className="text-xl font-bold uppercase mb-6">Live Tracking</h3>
          <div className="relative pl-8">
            <div className="absolute left-3.5 top-4 bottom-4 w-0.5 bg-black" />
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className={`relative flex items-start gap-4 pb-8 last:pb-0 ${step.done || step.active ? "" : "opacity-40"}`}>
                  <div className={`absolute -left-[17px] w-7 h-7 border-2 border-black flex items-center justify-center flex-shrink-0 ${step.done ? "bg-secondary" : step.active ? "bg-primary" : "bg-white"}`}>
                    <Icon className={`h-3.5 w-3.5 ${step.done ? "text-white" : "text-black"}`} />
                  </div>
                  <div>
                    <p className={`font-bold ${step.active ? "text-primary" : ""}`}>{step.label}</p>
                    <p className="text-xs font-medium text-muted-foreground">{step.time}</p>
                  </div>
                  {step.active && (
                    <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}
                      className="ml-auto text-xs font-bold text-primary">LIVE</motion.span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Delivery Details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black bg-card overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">Delivery Details</span>
          </div>
          <div className="divide-y-2 divide-black">
            {[
              { label: "Delivery Partner", value: "Ravi S — +91 9876543299" },
              { label: "Delivering To", value: "12, Perundurai Road, Erode — 638001" },
              { label: "Today's Meal", value: "Lunch: South Indian Meals" },
              { label: "Order ID", value: "ORD-2025-06-07-LN-42" },
            ].map((row) => (
              <div key={row.label} className="px-6 py-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{row.label}</p>
                <p className="font-bold mt-1">{row.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}
