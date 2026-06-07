import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { weeklyMenu } from "@/lib/mock-data";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Leaf, Flame } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function AdminDailyMenu() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">Daily Menu</h1>
            <p className="font-medium text-muted-foreground mt-1">Manage weekly meal schedules</p>
          </div>
          <Link href="/admin/daily-menu/add">
            <Button className="neo-btn h-11 px-5 rounded-none bg-primary text-black border-2 border-black font-bold gap-2">
              <Plus className="h-4 w-4" /> Add Menu
            </Button>
          </Link>
        </motion.div>

        <div className="space-y-6">
          {days.map((day, i) => {
            const menu = weeklyMenu[day];
            return (
              <motion.div key={day} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="neo-card border-4 border-black overflow-hidden">
                <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
                  <span className="font-bold uppercase tracking-widest">{day}</span>
                  <Link href={`/admin/daily-menu/${i + 1}/edit`}>
                    <button className="flex items-center gap-2 text-primary text-xs font-bold hover:underline">
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-black">
                  {(["breakfast", "lunch", "dinner"] as const).map((type, j) => {
                    const meal = menu[type];
                    const bgColors = ["#FFF5E1", "#E8F5E9", "#E3F2FD"];
                    return (
                      <div key={type} className="p-5 space-y-2" style={{ backgroundColor: bgColors[j] }}>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{type}</p>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-bold">{meal.name}</p>
                            <p className="text-xs text-primary font-bold">{meal.tamilName}</p>
                          </div>
                          {meal.isVeg
                            ? <Leaf className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                            : <Flame className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
                          }
                        </div>
                        <p className="text-xs font-medium text-muted-foreground line-clamp-2">{meal.description}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
