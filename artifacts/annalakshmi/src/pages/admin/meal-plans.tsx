import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { plans } from "@/lib/mock-data";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, Check } from "lucide-react";

export default function AdminMealPlans() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">Meal Plans</h1>
            <p className="font-medium text-muted-foreground mt-1">Manage subscription plan tiers</p>
          </div>
          <Link href="/admin/meal-plans/add">
            <Button className="neo-btn h-11 px-5 rounded-none bg-primary text-black border-2 border-black font-bold gap-2">
              <Plus className="h-4 w-4" /> Add Plan
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan, i) => (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="neo-card border-4 border-black p-6 space-y-4" style={{ backgroundColor: plan.color }}>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold uppercase">{plan.name}</h2>
                  <div className="text-3xl font-black mt-1">₹{plan.price.toLocaleString()}<span className="text-base font-medium text-muted-foreground">/mo</span></div>
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/meal-plans/${plan.id}/edit`}>
                    <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-primary transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                  </Link>
                  <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-destructive/20 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="font-medium text-sm">{plan.description}</p>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 font-bold text-sm">
                    <div className="w-4 h-4 bg-secondary border-2 border-black flex items-center justify-center flex-shrink-0">
                      <Check className="h-2.5 w-2.5 text-white" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between pt-3 border-t-2 border-black">
                <span className="font-bold text-sm">Status</span>
                <span className="bg-secondary text-white text-xs font-bold px-3 py-1 border-2 border-black">Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
