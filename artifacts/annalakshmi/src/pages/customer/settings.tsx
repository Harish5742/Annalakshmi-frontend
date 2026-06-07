import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function CustomerSettings() {
  const [settings, setSettings] = useState({
    menuUpdates: true,
    deliveryAlerts: true,
    billingReminders: true,
    offers: false,
    sms: true,
    whatsapp: true,
    email: true,
  });

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Settings</h1>
          <p className="font-medium text-muted-foreground mt-1">Manage your preferences</p>
        </motion.div>

        {/* Dietary Preferences */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Dietary Preferences</h3>
          <div className="space-y-1">
            <Label className="font-bold">Meal Preference</Label>
            <Select defaultValue="veg">
              <SelectTrigger className="h-12 rounded-none border-2 border-black font-bold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none border-2 border-black">
                <SelectItem value="veg" className="font-bold">Vegetarian Only</SelectItem>
                <SelectItem value="nonveg" className="font-bold">Non-Vegetarian Included</SelectItem>
                <SelectItem value="both" className="font-bold">No Preference</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Spice Level</Label>
            <Select defaultValue="medium">
              <SelectTrigger className="h-12 rounded-none border-2 border-black font-bold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none border-2 border-black">
                <SelectItem value="mild" className="font-bold">Mild</SelectItem>
                <SelectItem value="medium" className="font-bold">Medium</SelectItem>
                <SelectItem value="hot" className="font-bold">Hot</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Allergen Notes</Label>
            <textarea className="w-full neo-input border-2 border-black p-3 text-sm font-medium rounded-none resize-none h-20"
              placeholder="E.g. No groundnuts, no coconut..." />
          </div>
        </motion.div>

        {/* Delivery Preferences */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Delivery Preferences</h3>
          <div className="space-y-1">
            <Label className="font-bold">Preferred Lunch Time</Label>
            <Select defaultValue="12-1">
              <SelectTrigger className="h-12 rounded-none border-2 border-black font-bold"><SelectValue /></SelectTrigger>
              <SelectContent className="rounded-none border-2 border-black">
                <SelectItem value="12-1" className="font-bold">12:00 – 1:00 PM</SelectItem>
                <SelectItem value="1-2" className="font-bold">1:00 – 2:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Preferred Dinner Time</Label>
            <Select defaultValue="7-8">
              <SelectTrigger className="h-12 rounded-none border-2 border-black font-bold"><SelectValue /></SelectTrigger>
              <SelectContent className="rounded-none border-2 border-black">
                <SelectItem value="7-8" className="font-bold">7:00 – 8:00 PM</SelectItem>
                <SelectItem value="8-9" className="font-bold">8:00 – 9:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Delivery Instructions</Label>
            <textarea className="w-full neo-input border-2 border-black p-3 text-sm font-medium rounded-none resize-none h-20"
              placeholder="E.g. Leave at door, call before delivery, ring bell twice..." />
          </div>
        </motion.div>

        {/* Notification Preferences */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Notification Preferences</h3>
          <div className="space-y-4">
            {[
              { key: "menuUpdates", label: "Daily Menu Updates" },
              { key: "deliveryAlerts", label: "Delivery Alerts" },
              { key: "billingReminders", label: "Billing Reminders" },
              { key: "offers", label: "Offers & Promotions" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2 border-b border-black last:border-0">
                <Label className="font-bold cursor-pointer">{item.label}</Label>
                <Switch checked={settings[item.key as keyof typeof settings]}
                  onCheckedChange={() => toggle(item.key as keyof typeof settings)}
                  className="border-2 border-black" />
              </div>
            ))}
          </div>
          <h4 className="font-bold uppercase text-sm mt-4">Notification Channels</h4>
          <div className="space-y-3">
            {[
              { key: "sms", label: "SMS" },
              { key: "whatsapp", label: "WhatsApp" },
              { key: "email", label: "Email" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2 border-b border-black last:border-0">
                <Label className="font-bold cursor-pointer">{item.label}</Label>
                <Switch checked={settings[item.key as keyof typeof settings]}
                  onCheckedChange={() => toggle(item.key as keyof typeof settings)}
                  className="border-2 border-black" />
              </div>
            ))}
          </div>
        </motion.div>

        <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">
          Save All Settings
        </Button>
      </div>
    </CustomerLayout>
  );
}
