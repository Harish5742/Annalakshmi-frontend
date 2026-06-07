import { PublicLayout } from "@/components/layout/PublicLayout";
import { plans } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Plans() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 space-y-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm">
            Simple, Transparent Pricing
          </div>
          <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight">
            Choose Your Plan
          </h1>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            No hidden charges. No long-term lock-in. Cancel or pause anytime. All plans include free delivery within Erode.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`relative neo-card p-8 flex flex-col border-2 border-black ${plan.popular ? "border-4 shadow-[8px_8px_0px_0px_#000]" : ""}`}
              style={{ backgroundColor: plan.color }}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white font-bold text-xs px-4 py-1 border-2 border-black shadow-sm uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div className="space-y-2 mb-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">{plan.name}</h2>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black">₹{plan.price.toLocaleString()}</span>
                  <span className="font-bold text-muted-foreground">/month</span>
                </div>
                <p className="font-medium text-sm">{plan.description}</p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 font-bold text-sm">
                    <div className="w-5 h-5 bg-secondary border-2 border-black flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button data-testid={`btn-select-plan-${plan.id}`}
                  className={`w-full neo-btn h-12 rounded-none font-bold text-base ${plan.popular ? "bg-secondary text-white hover:bg-secondary/90" : "bg-black text-white hover:bg-black/80"}`}>
                  Get Started
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold uppercase tracking-tight">Compare Plans</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-4 border-black">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-4 text-left font-bold">Feature</th>
                  {plans.map(p => <th key={p.id} className="p-4 text-center font-bold">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Meals per Day", values: ["1", "2", "3", "3 (x4 portions)"] },
                  { feature: "Days per Week", values: ["5", "6", "7", "7"] },
                  { feature: "Menu Choice", values: ["Standard", "Veg/Non-Veg", "Premium", "Customizable"] },
                  { feature: "Free Delivery", values: ["Yes", "Yes", "Yes", "Yes"] },
                  { feature: "Priority Support", values: ["No", "No", "Yes", "Yes"] },
                  { feature: "Pause Option", values: ["Yes", "Yes", "Yes", "Yes"] },
                ].map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                    <td className="p-4 font-bold border-r-2 border-black">{row.feature}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="p-4 text-center font-medium border-r border-black last:border-r-0">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ teaser */}
        <section className="bg-primary border-4 border-black p-8 md:p-12 shadow-[8px_8px_0px_0px_#000] text-center space-y-6">
          <h2 className="text-3xl font-bold uppercase text-black">Still Have Questions?</h2>
          <p className="font-bold text-black text-lg">Read our FAQ or reach out — we reply within 2 hours on WhatsApp.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/faq"><Button className="neo-btn h-12 px-8 rounded-none bg-black text-white font-bold">Read FAQ</Button></Link>
            <Link href="/contact"><Button className="neo-btn h-12 px-8 rounded-none bg-white text-black font-bold border-2 border-black">Contact Us</Button></Link>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
