import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Camera, Save } from "lucide-react";

export default function CustomerProfile() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">My Profile</h1>
          <p className="font-medium text-muted-foreground mt-1">Manage your personal information</p>
        </motion.div>

        {saved && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-secondary text-white border-4 border-black p-4 font-bold shadow-[4px_4px_0px_0px_#000]">
            Profile updated successfully!
          </motion.div>
        )}

        {/* Avatar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black p-8 bg-card flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 bg-primary border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
              <span className="text-4xl font-black text-black">M</span>
            </div>
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-black text-white border-2 border-black flex items-center justify-center">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold">Murugan K</h2>
            <p className="font-medium text-muted-foreground text-sm">Standard Plan Member since Jan 2024</p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black p-8 bg-card space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold uppercase">Personal Information</h3>
            <Button variant="outline" onClick={() => setEditing(!editing)}
              className="neo-btn rounded-none border-2 border-black font-bold text-sm px-4">
              {editing ? "Cancel" : "Edit"}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <Label className="font-bold">First Name</Label>
              <Input data-testid="input-first-name" defaultValue="Murugan" disabled={!editing}
                className="neo-input h-12 rounded-none border-2 border-black disabled:opacity-60" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Last Name</Label>
              <Input data-testid="input-last-name" defaultValue="K" disabled={!editing}
                className="neo-input h-12 rounded-none border-2 border-black disabled:opacity-60" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Email</Label>
              <Input data-testid="input-email" type="email" defaultValue="murugan@example.com" disabled={!editing}
                className="neo-input h-12 rounded-none border-2 border-black disabled:opacity-60" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Phone</Label>
              <Input data-testid="input-phone" defaultValue="+91 9876543210" disabled={!editing}
                className="neo-input h-12 rounded-none border-2 border-black disabled:opacity-60" />
            </div>
          </div>

          {editing && (
            <Button onClick={handleSave} data-testid="btn-save-profile"
              className="neo-btn h-12 px-8 rounded-none bg-secondary text-white border-2 border-black font-bold gap-2">
              <Save className="h-4 w-4" /> Save Changes
            </Button>
          )}
        </motion.div>

        {/* Password */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black p-8 bg-card space-y-5">
          <h3 className="text-xl font-bold uppercase">Change Password</h3>
          <div className="space-y-1">
            <Label className="font-bold">Current Password</Label>
            <Input type="password" className="neo-input h-12 rounded-none border-2 border-black" placeholder="••••••••" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold">New Password</Label>
            <Input type="password" className="neo-input h-12 rounded-none border-2 border-black" placeholder="Min. 8 characters" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Confirm New Password</Label>
            <Input type="password" className="neo-input h-12 rounded-none border-2 border-black" placeholder="Repeat new password" />
          </div>
          <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">
            Update Password
          </Button>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}
