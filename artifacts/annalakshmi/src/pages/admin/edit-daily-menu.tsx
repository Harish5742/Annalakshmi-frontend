import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { weeklyMenu } from "@/lib/mock-data";

const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

export default function EditDailyMenu() {
  const params = useParams<{ id: string }>();
  const dayIdx = Math.max(0, parseInt(params.id || "1") - 1);
  const day = days[dayIdx] || "Monday";
  const menu = weeklyMenu[day];

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <Link href="/admin/daily-menu">
            <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Edit: {day}</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
          {(["breakfast", "lunch", "dinner"] as const).map((type, j) => {
            const meal = menu[type];
            const bgColors = ["#FFF5E1", "#E8F5E9", "#E3F2FD"];
            return (
              <div key={type} className="neo-card border-4 border-black p-6 space-y-4" style={{ backgroundColor: bgColors[j] }}>
                <h3 className="font-bold uppercase tracking-widest">{type}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label className="font-bold text-sm">Name (English)</Label>
                    <Input defaultValue={meal.name} className="neo-input h-11 rounded-none border-2 border-black bg-white" />
                  </div>
                  <div className="space-y-1">
                    <Label className="font-bold text-sm">Name (Tamil)</Label>
                    <Input defaultValue={meal.tamilName} className="neo-input h-11 rounded-none border-2 border-black bg-white" />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="font-bold text-sm">Description</Label>
                  <Textarea defaultValue={meal.description} className="neo-input rounded-none border-2 border-black bg-white resize-none" rows={2} />
                </div>
                <div className="space-y-1">
                  <Label className="font-bold text-sm">Calories (kcal)</Label>
                  <Input type="number" defaultValue={meal.calories} className="neo-input h-11 rounded-none border-2 border-black bg-white w-32" />
                </div>
              </div>
            );
          })}

          <div className="flex gap-3">
            <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">Save Changes</Button>
            <Link href="/admin/daily-menu">
              <Button variant="outline" className="neo-btn h-12 px-8 rounded-none border-2 border-black font-bold">Cancel</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
