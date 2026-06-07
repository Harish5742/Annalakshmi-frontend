import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Pencil, Plus, Trash2 } from "lucide-react";

const zones = [
  { id: "z1", name: "Erode City Core", areas: "Perundurai Road, Brough Road, EVN Road", fee: 0, active: true },
  { id: "z2", name: "Chithode & Veerappanchatram", areas: "Chithode Main Road, Veerappanchatram", fee: 20, active: true },
  { id: "z3", name: "Surampatti & Modachur", areas: "Surampatti, Modachur Road, Kasipalayam", fee: 30, active: true },
  { id: "z4", name: "Cauvery Nagar & Perundurai", areas: "Cauvery Nagar, Perundurai Town", fee: 40, active: false },
];

export default function AdminDeliverySettings() {
  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Delivery Settings</h1>
          <p className="font-medium text-muted-foreground mt-1">Configure zones, time slots, and fees</p>
        </motion.div>

        {/* Time Slots */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Delivery Time Slots</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { meal: "Breakfast", start: "07:30", end: "09:00" },
              { meal: "Lunch", start: "12:00", end: "13:30" },
              { meal: "Dinner", start: "19:30", end: "21:00" },
            ].map((slot) => (
              <div key={slot.meal} className="border-2 border-black p-4 bg-muted space-y-3">
                <p className="font-bold uppercase tracking-wide text-sm">{slot.meal}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">From</Label>
                    <Input type="time" defaultValue={slot.start} className="neo-input h-10 rounded-none border-2 border-black bg-white text-sm" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">To</Label>
                    <Input type="time" defaultValue={slot.end} className="neo-input h-10 rounded-none border-2 border-black bg-white text-sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button className="neo-btn h-11 px-6 rounded-none bg-primary text-black border-2 border-black font-bold">Save Time Slots</Button>
        </motion.div>

        {/* Delivery Zones */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card overflow-hidden">
          <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
            <span className="font-bold uppercase tracking-widest text-sm">Delivery Zones</span>
            <button className="flex items-center gap-2 text-primary text-xs font-bold hover:underline">
              <Plus className="h-3 w-3" /> Add Zone
            </button>
          </div>
          <div className="divide-y-2 divide-black">
            {zones.map((zone) => (
              <div key={zone.id} className="px-6 py-5 flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <p className="font-bold">{zone.name}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 border border-black ${zone.active ? "bg-secondary text-white" : "bg-muted"}`}>
                      {zone.active ? "Active" : "Disabled"}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mt-1">{zone.areas}</p>
                  <p className="text-sm font-bold mt-1">Delivery Fee: {zone.fee === 0 ? "Free" : `₹${zone.fee}`}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch defaultChecked={zone.active} className="border border-black" />
                  <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* General Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">General Delivery Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1">
              <Label className="font-bold">Max Delivery Radius (km)</Label>
              <Input type="number" defaultValue="15" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Delivery Partner Count</Label>
              <Input type="number" defaultValue="12" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Max Orders Per Partner</Label>
              <Input type="number" defaultValue="8" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Delivery Advance Notice (mins)</Label>
              <Input type="number" defaultValue="30" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
          </div>
          <Button className="neo-btn h-11 px-6 rounded-none bg-primary text-black border-2 border-black font-bold">Save Settings</Button>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
