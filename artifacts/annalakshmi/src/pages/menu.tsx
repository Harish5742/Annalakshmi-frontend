import { PublicLayout } from "@/components/layout/PublicLayout";
import { weeklyMenu } from "@/lib/mock-data";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Flame, Coffee, Sun, Moon } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function MealTypeIcon({ type }: { type: string }) {
  if (type === "breakfast") return <Coffee className="h-5 w-5" />;
  if (type === "lunch") return <Sun className="h-5 w-5" />;
  return <Moon className="h-5 w-5" />;
}

export default function MenuPreview() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const dayMenu = weeklyMenu[selectedDay];

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 space-y-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm">
            Fresh Every Day
          </div>
          <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight">Weekly Menu</h1>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            Our menu changes daily to keep things exciting. All meals are freshly prepared in our Erode kitchen every morning.
          </p>
        </motion.div>

        {/* Day Tabs */}
        <div className="overflow-x-auto">
          <div className="flex gap-2 min-w-max mx-auto md:justify-center">
            {days.map((day) => (
              <button key={day} data-testid={`tab-day-${day}`}
                onClick={() => setSelectedDay(day)}
                className={`px-5 py-3 font-bold border-2 border-black transition-all text-sm uppercase tracking-wide ${
                  selectedDay === day
                    ? "bg-primary text-black shadow-[4px_4px_0px_0px_#000] -translate-y-1"
                    : "bg-card hover:bg-muted"
                }`}>
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards */}
        <AnimatePresence mode="wait">
          <motion.div key={selectedDay} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(["breakfast", "lunch", "dinner"] as const).map((mealType, idx) => {
              const meal = dayMenu[mealType];
              const bgColors = ["#FFF5E1", "#E8F5E9", "#E3F2FD"];
              return (
                <div key={mealType} className="neo-card border-4 border-black overflow-hidden" style={{ backgroundColor: bgColors[idx] }}>
                  <div className="bg-black text-white px-6 py-4 flex items-center gap-3">
                    <MealTypeIcon type={mealType} />
                    <span className="font-bold uppercase tracking-widest text-sm">{mealType}</span>
                    {meal.isVeg
                      ? <span className="ml-auto flex items-center gap-1 text-green-400 text-xs font-bold"><Leaf className="h-3 w-3" /> Veg</span>
                      : <span className="ml-auto flex items-center gap-1 text-red-400 text-xs font-bold"><Flame className="h-3 w-3" /> Non-Veg</span>
                    }
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold leading-tight">{meal.name}</h3>
                      <p className="text-primary font-bold text-sm mt-1">{meal.tamilName}</p>
                    </div>
                    <p className="font-medium">{meal.description}</p>
                    <div className="space-y-2">
                      <p className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Key Ingredients</p>
                      <div className="flex flex-wrap gap-2">
                        {meal.ingredients.map((ing) => (
                          <span key={ing} className="bg-white border-2 border-black px-2 py-1 text-xs font-bold">{ing}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t-2 border-black">
                      <span className="font-bold text-sm">Calories</span>
                      <span className="font-black text-primary">{meal.calories} kcal</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <div className="text-center space-y-4 py-8">
          <p className="text-xl font-bold">Liked what you see? Subscribe to get these meals delivered every day.</p>
          <a href="/plans">
            <button className="neo-btn h-14 px-10 bg-primary text-black border-2 border-black font-bold text-lg">
              View Subscription Plans
            </button>
          </a>
        </div>
      </div>
    </PublicLayout>
  );
}
