import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/mock-data";
import { Check, ArrowUp, ArrowDown } from "lucide-react";
import { Link } from "wouter";

export default function CustomerPlans() {
  const currentPlanId = "standard";

  return (
    <CustomerLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Choose Plan</h1>
          <p className="font-medium text-muted-foreground mt-1">Upgrade, downgrade, or change your subscription plan</p>
        </motion.div>

        <div className="bg-secondary text-white border-4 border-black p-5 shadow-[4px_4px_0px_0px_#000]">
          <span className="font-bold">Current Plan: </span>
          <span className="font-black text-primary">Standard — ₹2,499/month</span>
          <span className="font-medium ml-2 text-white/80">Renews July 1, 2025</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => {
            const isCurrent = plan.id === currentPlanId;
            const isUpgrade = plans.findIndex(p => p.id === plan.id) > plans.findIndex(p => p.id === currentPlanId);
            return (
              <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className={`neo-card p-6 flex flex-col border-4 ${isCurrent ? "border-secondary shadow-[6px_6px_0px_0px_#2D6A4F]" : "border-black"}`}
                style={{ backgroundColor: plan.color }}>
                {isCurrent && (
                  <div className="bg-secondary text-white font-bold text-xs px-3 py-1 border-2 border-black self-start mb-3 shadow-sm">
                    Current Plan
                  </div>
                )}
                <h2 className="text-2xl font-bold uppercase">{plan.name}</h2>
                <div className="my-3">
                  <span className="text-4xl font-black">₹{plan.price.toLocaleString()}</span>
                  <span className="font-bold text-muted-foreground">/mo</span>
                </div>
                <p className="font-medium text-sm mb-4 flex-1">{plan.description}</p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-bold text-xs">
                      <div className="w-4 h-4 bg-secondary border-2 border-black flex items-center justify-center flex-shrink-0">
                        <Check className="h-2.5 w-2.5 text-white" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                {isCurrent ? (
                  <Button disabled className="w-full neo-btn h-11 rounded-none bg-secondary text-white border-2 border-black font-bold opacity-100">
                    Active
                  </Button>
                ) : (
                  <Link href="/customer/checkout">
                    <Button className={`w-full neo-btn h-11 rounded-none font-bold text-sm gap-2 border-2 border-black ${isUpgrade ? "bg-black text-white" : "bg-white text-black"}`}>
                      {isUpgrade ? <><ArrowUp className="h-4 w-4" /> Upgrade</> : <><ArrowDown className="h-4 w-4" /> Downgrade</>}
                    </Button>
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="neo-card border-2 border-black p-6 bg-card">
          <p className="font-bold text-sm">Plan changes take effect from the next billing cycle. You will receive a pro-rated credit if downgrading mid-month.</p>
        </div>
      </div>
    </CustomerLayout>
  );
}
