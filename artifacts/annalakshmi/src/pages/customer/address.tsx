import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addresses } from "@/lib/mock-data";
import { useState } from "react";
import { Plus, Pencil, Trash2, MapPin, Check } from "lucide-react";

export default function CustomerAddress() {
  const [showForm, setShowForm] = useState(false);
  const [addrList, setAddrList] = useState(addresses);

  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">Manage Addresses</h1>
            <p className="font-medium text-muted-foreground mt-1">Save delivery addresses for quick checkout</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} data-testid="btn-add-address"
            className="neo-btn h-11 px-5 rounded-none bg-primary text-black border-2 border-black font-bold gap-2">
            <Plus className="h-4 w-4" /> Add New
          </Button>
        </motion.div>

        {/* Add Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
            className="neo-card border-4 border-black p-6 bg-[#FFF5E1] space-y-5">
            <h3 className="text-xl font-bold uppercase">New Address</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="font-bold">Label</Label>
                <Input placeholder="Home / Office / Other" className="neo-input h-11 rounded-none border-2 border-black" />
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Full Name</Label>
                <Input placeholder="Murugan K" className="neo-input h-11 rounded-none border-2 border-black" />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Street Address</Label>
              <Input placeholder="Door No, Street, Area" className="neo-input h-11 rounded-none border-2 border-black" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="font-bold">City</Label>
                <Input defaultValue="Erode" className="neo-input h-11 rounded-none border-2 border-black" />
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Pincode</Label>
                <Input placeholder="638001" className="neo-input h-11 rounded-none border-2 border-black" />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Phone Number</Label>
              <Input placeholder="+91 9876543210" className="neo-input h-11 rounded-none border-2 border-black" />
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setShowForm(false)} className="neo-btn h-11 px-6 rounded-none bg-secondary text-white border-2 border-black font-bold">Save Address</Button>
              <Button variant="outline" onClick={() => setShowForm(false)} className="neo-btn h-11 px-6 rounded-none border-2 border-black font-bold">Cancel</Button>
            </div>
          </motion.div>
        )}

        {/* Address List */}
        <div className="space-y-4">
          {addrList.map((addr, i) => (
            <motion.div key={addr.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`neo-card border-4 p-6 bg-card space-y-3 ${addr.isDefault ? "border-secondary shadow-[6px_6px_0px_0px_#2D6A4F]" : "border-black"}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary border-2 border-black flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <span className="font-bold text-lg">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="ml-2 bg-secondary text-white text-xs font-bold px-2 py-0.5 border border-black">Default</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => setAddrList(addrList.filter(a => a.id !== addr.id))}
                    className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-destructive/10">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="font-medium text-sm">
                <p>{addr.name}</p>
                <p>{addr.address}, {addr.city} — {addr.pincode}</p>
                <p className="text-muted-foreground">{addr.phone}</p>
              </div>
              {!addr.isDefault && (
                <button className="flex items-center gap-2 text-xs font-bold text-secondary hover:underline">
                  <Check className="h-3 w-3" /> Set as Default
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </CustomerLayout>
  );
}
