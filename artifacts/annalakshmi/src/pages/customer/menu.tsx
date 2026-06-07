import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { weeklyMenu } from "@/lib/mock-data";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Flame, Coffee, Sun, Moon } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function CustomerMenu() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const dayMenu = weeklyMenu[selectedDay];

  return (
    <CustomerLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">This Week's Menu</h1>
          <p className="font-medium text-muted-foreground mt-1">Your Standard plan includes Lunch and Dinner</p>
        </motion.div>

        {/* Day Tabs */}
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max">
            {days.map((day) => (
              <button key={day} data-testid={`tab-day-${day}`}
                onClick={() => setSelectedDay(day)}
                className={`px-5 py-3 font-bold border-2 border-black transition-all text-sm uppercase tracking-wide flex-shrink-0 ${
                  selectedDay === day ? "bg-secondary text-white shadow-[4px_4px_0px_0px_#000] -translate-y-1" : "bg-card hover:bg-muted"
                }`}>
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        {/* Meal Cards */}
        <AnimatePresence mode="wait">
          <motion.div key={selectedDay} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(["breakfast", "lunch", "dinner"] as const).map((type, idx) => {
              const meal = dayMenu[type];
              const isIncluded = type !== "breakfast";
              const bgColors = ["#FFF5E1", "#E8F5E9", "#E3F2FD"];
              const icons = [Coffee, Sun, Moon];
              const Icon = icons[idx];

              return (
                <div key={type} className={`neo-card border-4 overflow-hidden ${isIncluded ? "border-secondary shadow-[4px_4px_0px_0px_#2D6A4F]" : "border-black opacity-60"}`}
                  style={{ backgroundColor: bgColors[idx] }}>
                  <div className={`px-5 py-3 flex items-center gap-3 ${isIncluded ? "bg-secondary text-white" : "bg-black text-white"}`}>
                    <Icon className="h-4 w-4" />
                    <span className="font-bold uppercase tracking-widest text-xs">{type}</span>
                    {!isIncluded && <span className="ml-auto text-xs font-bold text-yellow-300">Upgrade for Breakfast</span>}
                    {isIncluded && <span className="ml-auto text-xs font-bold">Included</span>}
                    {meal.isVeg
                      ? <span className="flex items-center gap-1 text-green-300 text-xs font-bold"><Leaf className="h-3 w-3" /> Veg</span>
                      : <span className="flex items-center gap-1 text-red-300 text-xs font-bold"><Flame className="h-3 w-3" /> Non-Veg</span>
                    }
                  </div>
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-xl font-bold">{meal.name}</h3>
                      <p className="text-primary font-bold text-sm">{meal.tamilName}</p>
                    </div>
                    <p className="font-medium text-sm">{meal.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {meal.ingredients.slice(0, 4).map((ing) => (
                        <span key={ing} className="bg-white border-2 border-black px-2 py-0.5 text-xs font-bold">{ing}</span>
                      ))}
                    </div>
                    <div className="flex justify-between pt-2 border-t-2 border-black">
                      <span className="text-xs font-bold text-muted-foreground">Calories</span>
                      <span className="font-black text-primary text-sm">{meal.calories} kcal</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="neo-card border-2 border-black bg-[#FFF5E1] p-5">
          <p className="font-bold text-sm">Your plan includes Lunch and Dinner only. <a href="/customer/plans" className="text-primary underline">Upgrade to Premium</a> for Breakfast coverage too.</p>
        </div>
      </div>
    </CustomerLayout>
  );
}
