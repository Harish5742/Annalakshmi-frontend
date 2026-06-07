import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminSystemSettings() {
  const [announcements, setAnnouncements] = useState([
    { id: 1, text: "Free delivery on all orders above ₹500 this weekend!", active: true },
  ]);
  const [bannerEnabled, setBannerEnabled] = useState(true);

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">System Settings</h1>
          <p className="font-medium text-muted-foreground mt-1">Manage kitchen-wide configurations</p>
        </motion.div>

        {/* Kitchen Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Kitchen Information</h3>
          <div className="space-y-1">
            <Label className="font-bold">Kitchen Name</Label>
            <Input defaultValue="Annalakshmi Cloud Kitchen" className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Address</Label>
            <Textarea defaultValue="17/A, Perundurai Main Road, Near Sakthi Mills Junction, Erode — 638001, Tamil Nadu" className="neo-input rounded-none border-2 border-black resize-none" rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="font-bold">Support Email</Label>
              <Input defaultValue="support@annalakshmi.com" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Support Phone</Label>
              <Input defaultValue="+91 9876543210" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
          </div>
          <Button className="neo-btn h-11 px-6 rounded-none bg-primary text-black border-2 border-black font-bold">Save Info</Button>
        </motion.div>

        {/* Operating Hours */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Operating Hours</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { day: "Monday – Saturday", open: "05:00", close: "22:00" },
              { day: "Sunday", open: "05:00", close: "14:00" },
            ].map((h) => (
              <div key={h.day} className="border-2 border-black p-4 bg-muted space-y-3">
                <p className="font-bold text-sm">{h.day}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Opens</Label>
                    <Input type="time" defaultValue={h.open} className="neo-input h-10 rounded-none border-2 border-black bg-white" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-bold">Closes</Label>
                    <Input type="time" defaultValue={h.close} className="neo-input h-10 rounded-none border-2 border-black bg-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button className="neo-btn h-11 px-6 rounded-none bg-primary text-black border-2 border-black font-bold">Save Hours</Button>
        </motion.div>

        {/* Announcements */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold uppercase">Announcement Banner</h3>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold">{bannerEnabled ? "Enabled" : "Disabled"}</span>
              <Switch checked={bannerEnabled} onCheckedChange={setBannerEnabled} className="border border-black" />
            </div>
          </div>
          <div className="space-y-3">
            {announcements.map((ann) => (
              <div key={ann.id} className="flex gap-3 items-start">
                <Textarea defaultValue={ann.text} className="neo-input rounded-none border-2 border-black resize-none flex-1" rows={2} />
                <button onClick={() => setAnnouncements(announcements.filter(a => a.id !== ann.id))}
                  className="w-10 h-10 border-2 border-black bg-red-100 flex items-center justify-center hover:bg-red-200 flex-shrink-0 mt-0.5">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setAnnouncements([...announcements, { id: Date.now(), text: "", active: true }])}
            className="flex items-center gap-2 text-sm font-bold text-primary hover:underline">
            <Plus className="h-4 w-4" /> Add Announcement
          </button>
          <Button className="neo-btn h-11 px-6 rounded-none bg-primary text-black border-2 border-black font-bold">Save Announcements</Button>
        </motion.div>

        {/* Holiday Management */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-5">
          <h3 className="text-xl font-bold uppercase">Holiday Management</h3>
          <p className="font-medium text-sm text-muted-foreground">Add dates when the kitchen will be closed. Subscribers will be notified automatically.</p>
          <div className="space-y-3">
            {["2025-10-02", "2025-11-01", "2025-11-04"].map((date, i) => (
              <div key={i} className="flex items-center justify-between border-2 border-black p-3 bg-muted">
                <span className="font-bold">{new Date(date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
                <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-red-100">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Input type="date" className="neo-input h-11 rounded-none border-2 border-black flex-1" />
            <Button className="neo-btn h-11 px-5 rounded-none bg-black text-white border-2 border-black font-bold gap-2">
              <Plus className="h-4 w-4" /> Add
            </Button>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
