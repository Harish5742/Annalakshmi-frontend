import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calendar, Pause, X, ArrowRight, CheckCircle } from "lucide-react";

export default function ActiveSubscription() {
  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Active Subscription</h1>
          <p className="font-medium text-muted-foreground mt-1">Manage your current meal plan</p>
        </motion.div>

        {/* Current Plan Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-secondary bg-[#E8F5E9] p-8 shadow-[8px_8px_0px_0px_#2D6A4F]">
          <div className="flex justify-between items-start">
            <div>
              <div className="bg-secondary text-white font-bold text-xs px-3 py-1 border-2 border-black inline-block mb-3">Active</div>
              <h2 className="text-3xl font-black uppercase">Standard Plan</h2>
              <p className="font-bold text-2xl mt-1">₹2,499<span className="text-base font-medium text-muted-foreground">/month</span></p>
            </div>
            <CheckCircle className="h-10 w-10 text-secondary" />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6 border-t-2 border-black pt-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Start Date</p>
              <p className="font-black mt-1">Jan 15, 2024</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Next Billing</p>
              <p className="font-black mt-1">Jul 1, 2025</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Meals Per Day</p>
              <p className="font-black mt-1">2 (Lunch + Dinner)</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Delivery Days</p>
              <p className="font-black mt-1">Mon – Sat</p>
            </div>
          </div>
        </motion.div>

        {/* Delivery Schedule */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">This Week's Deliveries</span>
          </div>
          <div className="divide-y-2 divide-black">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day, i) => (
              <div key={day} className="px-6 py-4 flex justify-between items-center">
                <span className="font-bold">{day}</span>
                <div className="flex gap-2">
                  <span className="bg-secondary text-white text-xs font-bold px-2 py-1 border border-black">Lunch 12–1 PM</span>
                  <span className="bg-secondary text-white text-xs font-bold px-2 py-1 border border-black">Dinner 8–9 PM</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-4">
          <h3 className="text-xl font-bold uppercase">Subscription Actions</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/customer/plans" className="flex-1">
              <Button className="neo-btn w-full h-12 rounded-none bg-primary text-black border-2 border-black font-bold gap-2">
                <ArrowRight className="h-4 w-4" /> Change Plan
              </Button>
            </Link>
            <Button variant="outline" className="neo-btn flex-1 h-12 rounded-none border-2 border-black font-bold gap-2 bg-yellow-50">
              <Pause className="h-4 w-4" /> Pause Subscription
            </Button>
            <Button variant="outline" className="neo-btn flex-1 h-12 rounded-none border-2 border-black font-bold gap-2 bg-red-50 text-destructive hover:bg-destructive hover:text-white">
              <X className="h-4 w-4" /> Cancel Subscription
            </Button>
          </div>
          <p className="text-xs font-medium text-muted-foreground">Cancellations and pauses take effect from the next billing cycle. Contact support for urgent requests.</p>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}
