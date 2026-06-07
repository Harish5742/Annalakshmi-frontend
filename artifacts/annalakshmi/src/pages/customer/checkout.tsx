import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { addresses, plans } from "@/lib/mock-data";
import { useState } from "react";
import { Link } from "wouter";
import { MapPin, CreditCard, Smartphone, Banknote, Check } from "lucide-react";

const paymentMethods = [
  { id: "upi", label: "UPI (GPay / PhonePe / Paytm)", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

export default function CustomerCheckout() {
  const plan = plans[1];
  const [selectedAddr, setSelectedAddr] = useState("a1");
  const [selectedPayment, setSelectedPayment] = useState("upi");

  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Checkout</h1>
          <p className="font-medium text-muted-foreground mt-1">Complete your subscription</p>
        </motion.div>

        {/* Order Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-primary p-6 shadow-[6px_6px_0px_0px_#000]">
          <h3 className="font-bold uppercase tracking-widest text-sm mb-3 text-black">Order Summary</h3>
          <div className="space-y-2 text-black">
            <div className="flex justify-between font-bold text-xl">
              <span>{plan.name} Plan</span>
              <span>₹{plan.price.toLocaleString()}/mo</span>
            </div>
            <div className="text-sm font-medium">{plan.description}</div>
            <div className="border-t-2 border-black pt-2 flex justify-between font-black text-lg">
              <span>Total (First Month)</span>
              <span>₹{plan.price.toLocaleString()}</span>
            </div>
          </div>
        </motion.div>

        {/* Address Selection */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-4">
          <h3 className="text-xl font-bold uppercase">Delivery Address</h3>
          <div className="space-y-3">
            {addresses.map((addr) => (
              <div key={addr.id} onClick={() => setSelectedAddr(addr.id)}
                className={`p-4 border-2 cursor-pointer transition-all flex items-start gap-4 ${selectedAddr === addr.id ? "border-secondary bg-[#E8F5E9] shadow-[4px_4px_0px_0px_#2D6A4F]" : "border-black bg-white hover:bg-muted"}`}>
                <div className={`w-6 h-6 border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5 ${selectedAddr === addr.id ? "bg-secondary" : "bg-white"}`}>
                  {selectedAddr === addr.id && <Check className="h-3 w-3 text-white" />}
                </div>
                <div>
                  <span className="font-bold">{addr.label}</span>
                  <p className="text-sm font-medium">{addr.address}, {addr.city} — {addr.pincode}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/customer/address" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
            <MapPin className="h-4 w-4" /> Add a new address
          </Link>
        </motion.div>

        {/* Payment Method */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-4">
          <h3 className="text-xl font-bold uppercase">Payment Method</h3>
          <div className="space-y-3">
            {paymentMethods.map((pm) => {
              const Icon = pm.icon;
              return (
                <div key={pm.id} onClick={() => setSelectedPayment(pm.id)}
                  className={`p-4 border-2 cursor-pointer flex items-center gap-4 transition-all ${selectedPayment === pm.id ? "border-secondary bg-[#E8F5E9] shadow-[4px_4px_0px_0px_#2D6A4F]" : "border-black bg-white hover:bg-muted"}`}>
                  <div className={`w-6 h-6 border-2 border-black flex items-center justify-center flex-shrink-0 ${selectedPayment === pm.id ? "bg-secondary" : "bg-white"}`}>
                    {selectedPayment === pm.id && <Check className="h-3 w-3 text-white" />}
                  </div>
                  <Icon className="h-5 w-5" />
                  <span className="font-bold">{pm.label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <Link href="/customer/payment-summary">
          <Button data-testid="btn-confirm-order" className="neo-btn w-full h-14 rounded-none bg-secondary text-white border-4 border-black font-bold text-lg shadow-[6px_6px_0px_0px_#000]">
            Confirm Subscription — ₹{plan.price.toLocaleString()}
          </Button>
        </Link>

        <p className="text-xs font-medium text-center text-muted-foreground">
          By subscribing, you agree to our Terms & Conditions. Your subscription auto-renews monthly. Cancel anytime.
        </p>
      </div>
    </CustomerLayout>
  );
}
