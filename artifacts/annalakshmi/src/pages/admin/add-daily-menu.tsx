import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

function MealSlotForm({ mealType, bgColor }: { mealType: string; bgColor: string }) {
  return (
    <div className="neo-card border-2 border-black p-5 space-y-4" style={{ backgroundColor: bgColor }}>
      <h3 className="font-bold uppercase tracking-widest text-sm">{mealType}</h3>
      <div className="space-y-1">
        <Label className="font-bold text-xs">Dish Name (English)</Label>
        <Input className="neo-input h-10 rounded-none border-2 border-black bg-white text-sm" placeholder="e.g. Idli & Sambar" />
      </div>
      <div className="space-y-1">
        <Label className="font-bold text-xs">Dish Name (Tamil)</Label>
        <Input className="neo-input h-10 rounded-none border-2 border-black bg-white text-sm" placeholder="இட்லி & சாம்பார்" />
      </div>
      <div className="space-y-1">
        <Label className="font-bold text-xs">Description</Label>
        <Textarea className="neo-input rounded-none border-2 border-black bg-white resize-none text-sm" rows={2} placeholder="Brief description..." />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="font-bold text-xs">Dietary Type</Label>
          <Select defaultValue="veg">
            <SelectTrigger className="h-10 rounded-none border-2 border-black bg-white font-bold text-sm"><SelectValue /></SelectTrigger>
            <SelectContent className="rounded-none border-2 border-black">
              <SelectItem value="veg" className="font-bold">Vegetarian</SelectItem>
              <SelectItem value="nonveg" className="font-bold">Non-Vegetarian</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="font-bold text-xs">Calories (kcal)</Label>
          <Input type="number" className="neo-input h-10 rounded-none border-2 border-black bg-white text-sm" placeholder="350" />
        </div>
      </div>
    </div>
  );
}

export default function AddDailyMenu() {
  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <Link href="/admin/daily-menu">
            <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Add Daily Menu</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
          <div className="neo-card border-4 border-black bg-card p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="font-bold">Day</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-none border-2 border-black font-bold"><SelectValue placeholder="Select day" /></SelectTrigger>
                  <SelectContent className="rounded-none border-2 border-black">
                    {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(d => (
                      <SelectItem key={d} value={d} className="font-bold">{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Effective Date</Label>
                <Input type="date" className="neo-input h-12 rounded-none border-2 border-black" />
              </div>
            </div>
          </div>

          <MealSlotForm mealType="Breakfast" bgColor="#FFF5E1" />
          <MealSlotForm mealType="Lunch" bgColor="#E8F5E9" />
          <MealSlotForm mealType="Dinner" bgColor="#E3F2FD" />

          <div className="flex gap-3">
            <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">Publish Menu</Button>
            <Link href="/admin/daily-menu">
              <Button variant="outline" className="neo-btn h-12 px-8 rounded-none border-2 border-black font-bold">Cancel</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
