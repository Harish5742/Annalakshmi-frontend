import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ClipboardList, ChefHat, Truck, Star } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: ClipboardList,
    title: "Choose Your Plan",
    desc: "Browse our 4 flexible subscription tiers — Basic, Standard, Premium, or Family. Pick the one that fits your household and budget. No upfront commitments.",
    detail: ["Select meal frequency (1–3 meals/day)", "Choose delivery days (5, 6, or 7 days/week)", "Indicate dietary preference (Veg / Non-Veg)", "Enter your delivery address in Erode"],
    bg: "#FFF5E1",
  },
  {
    num: "02",
    icon: ChefHat,
    title: "We Cook Fresh",
    desc: "Our chefs begin cooking at 4:30 AM using vegetables sourced from Erode market that same morning. Every meal is made-to-order — no batch cooking, no frozen ingredients.",
    detail: ["FSSAI-certified kitchen in Erode", "Traditional Tamil recipes", "Fresh vegetables sourced daily", "Hygienically packaged in eco-friendly containers"],
    bg: "#E8F5E9",
  },
  {
    num: "03",
    icon: Truck,
    title: "Hot Delivery to Your Door",
    desc: "Our trained delivery partners ensure your food arrives hot and on time. We use insulated bags to maintain temperature throughout the delivery.",
    detail: ["Breakfast: 7:30–9:00 AM", "Lunch: 12:00–1:30 PM", "Dinner: 7:30–9:00 PM", "Real-time delivery tracking in the app"],
    bg: "#E3F2FD",
  },
  {
    num: "04",
    icon: Star,
    title: "Enjoy & Repeat",
    desc: "Sit back, eat well, and tell us how we did. Your feedback shapes the menu. Most of our customers have been with us for over a year — that's the Annalakshmi promise.",
    detail: ["Rate each meal from your dashboard", "Request customizations for next month", "Refer friends for 10% discount", "Pause or cancel anytime"],
    bg: "#FCE4EC",
  },
];

export default function HowItWorks() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 space-y-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm">
            Simple as 1-2-3-4
          </div>
          <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight">How It Works</h1>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            Getting daily home-cooked meals delivered to your door in Erode is easier than you think.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 0;
            return (
              <motion.div key={step.num} initial={{ opacity: 0, x: isEven ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }} viewport={{ once: true }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-0 border-4 border-black shadow-[8px_8px_0px_0px_#000] overflow-hidden ${!isEven ? "md:[direction:rtl]" : ""}`}>
                <div className="p-8 md:p-12 space-y-6" style={{ backgroundColor: step.bg, direction: "ltr" }}>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-black text-white flex items-center justify-center border-2 border-black">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="text-6xl font-black text-transparent" style={{ WebkitTextStroke: "2px black" }}>{step.num}</span>
                  </div>
                  <h2 className="text-3xl font-bold">{step.title}</h2>
                  <p className="font-medium text-lg">{step.desc}</p>
                </div>
                <div className="bg-card border-l-4 border-black p-8 md:p-12 space-y-4" style={{ direction: "ltr" }}>
                  <h3 className="font-bold text-lg uppercase tracking-widest text-muted-foreground">What This Means</h3>
                  <ul className="space-y-3">
                    {step.detail.map((d, j) => (
                      <motion.li key={j} initial={{ opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.1 }} viewport={{ once: true }}
                        className="flex items-start gap-3 font-bold">
                        <div className="w-6 h-6 bg-primary border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-black">{j + 1}</div>
                        {d}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-primary border-4 border-black p-10 shadow-[8px_8px_0px_0px_#000] text-center space-y-6">
          <h2 className="text-4xl font-bold uppercase text-black">Ready to Start?</h2>
          <p className="text-black font-bold text-lg">Join 400+ families in Erode who eat well every single day.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/plans"><Button className="neo-btn h-14 px-10 rounded-none bg-black text-white font-bold text-lg">See Plans</Button></Link>
            <Link href="/contact"><Button className="neo-btn h-14 px-10 rounded-none bg-white text-black border-2 border-black font-bold text-lg">Ask a Question</Button></Link>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
