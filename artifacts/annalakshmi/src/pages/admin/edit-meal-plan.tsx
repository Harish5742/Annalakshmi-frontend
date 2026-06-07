import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { plans } from "@/lib/mock-data";

export default function EditMealPlan() {
  const params = useParams<{ id: string }>();
  const plan = plans.find(p => p.id === params.id) || plans[0];

  return (
    <AdminLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <Link href="/admin/meal-plans">
            <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Edit: {plan.name}</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-8 space-y-6">
          <div className="space-y-1">
            <Label className="font-bold">Plan Name</Label>
            <Input defaultValue={plan.name} className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="font-bold">Price (₹/month)</Label>
              <Input type="number" defaultValue={plan.price} className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Meals per Day</Label>
              <Input type="number" defaultValue={plan.features[0]?.match(/\d+/)?.[0] || "2"} className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Description</Label>
            <Textarea defaultValue={plan.description} className="neo-input rounded-none border-2 border-black resize-none" rows={3} />
          </div>
          <div className="space-y-3">
            <Label className="font-bold">Features</Label>
            {plan.features.map((f, i) => (
              <Input key={i} defaultValue={f} className="neo-input h-10 rounded-none border-2 border-black" />
            ))}
          </div>
          <div className="flex gap-3">
            <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">Save Changes</Button>
            <Link href="/admin/meal-plans">
              <Button variant="outline" className="neo-btn h-12 px-8 rounded-none border-2 border-black font-bold">Cancel</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
