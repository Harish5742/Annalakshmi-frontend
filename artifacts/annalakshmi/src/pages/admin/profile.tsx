import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield } from "lucide-react";

export default function AdminProfile() {
  return (
    <AdminLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Admin Profile</h1>
        </motion.div>

        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-primary p-8 flex flex-col items-center gap-4 shadow-[8px_8px_0px_0px_#000]">
          <div className="w-24 h-24 bg-black border-4 border-white flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]">
            <span className="text-4xl font-black text-primary">A</span>
          </div>
          <div className="text-center text-black">
            <h2 className="text-2xl font-bold">Admin Rajan</h2>
            <div className="flex items-center gap-2 justify-center mt-1">
              <Shield className="h-4 w-4" />
              <span className="font-bold text-sm">Super Administrator</span>
            </div>
          </div>
        </motion.div>

        {/* Edit Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card p-8 space-y-5">
          <h3 className="text-xl font-bold uppercase">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="font-bold">First Name</Label>
              <Input defaultValue="Rajan" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
            <div className="space-y-1">
              <Label className="font-bold">Last Name</Label>
              <Input defaultValue="S" className="neo-input h-12 rounded-none border-2 border-black" />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Email</Label>
            <Input defaultValue="admin@annalakshmi.com" type="email" className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Phone</Label>
            <Input defaultValue="+91 9876543211" className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">Save Changes</Button>
        </motion.div>

        {/* Password */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black bg-card p-8 space-y-5">
          <h3 className="text-xl font-bold uppercase">Change Password</h3>
          <div className="space-y-1">
            <Label className="font-bold">Current Password</Label>
            <Input type="password" className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold">New Password</Label>
            <Input type="password" className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold">Confirm New Password</Label>
            <Input type="password" className="neo-input h-12 rounded-none border-2 border-black" />
          </div>
          <Button className="neo-btn h-12 px-8 rounded-none bg-black text-white border-2 border-black font-bold">Update Password</Button>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
