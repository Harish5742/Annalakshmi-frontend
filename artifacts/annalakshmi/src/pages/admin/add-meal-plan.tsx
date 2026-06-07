import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AddMealPlan() {
  const [features, setFeatures] = useState(["", ""]);

  return (
    <AdminLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <Link href="/admin/meal-plans">
            <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Add Meal Plan</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-8 space-y-6">
          <div className="space-y-1">
            <Label className="font-bold">Plan Name</Label>
            <Input className="neo-input h-12 rounded-none border-2 border-black" placeholder="e.g. Senior Care" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="font-bold">Price (₹/month)</Label>
              <Input type="number" className="neo-input h-12 rounded-none border-2 border-black" placeholder="2499" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Meals per Day</Label>
              <Input type="number" className="neo-input h-12 rounded-none border-2 border-black" placeholder="2" />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Description</Label>
            <Textarea className="neo-input rounded-none border-2 border-black resize-none" rows={3} placeholder="Brief description of this plan..." />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label className="font-bold">Features</Label>
              <button onClick={() => setFeatures([...features, ""])}
                className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                <Plus className="h-3 w-3" /> Add Feature
              </button>
            </div>
            {features.map((f, i) => (
              <div key={i} className="flex gap-2">
                <Input value={f} onChange={e => setFeatures(features.map((x, j) => j === i ? e.target.value : x))}
                  className="neo-input h-10 rounded-none border-2 border-black flex-1" placeholder={`Feature ${i + 1}`} />
                <button onClick={() => setFeatures(features.filter((_, j) => j !== i))}
                  className="w-10 h-10 border-2 border-black bg-red-100 flex items-center justify-center hover:bg-red-200">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Delivery Days</Label>
            <Input className="neo-input h-12 rounded-none border-2 border-black" placeholder="e.g. Monday – Saturday" />
          </div>
          <div className="flex gap-3">
            <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">Create Plan</Button>
            <Link href="/admin/meal-plans">
              <Button variant="outline" className="neo-btn h-12 px-8 rounded-none border-2 border-black font-bold">Cancel</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
