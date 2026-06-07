import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function Register() {
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <PublicLayout>
      <div className="flex items-center justify-center px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="w-full max-w-md">
          <div className="neo-card border-4 border-black bg-card p-8 md:p-10 space-y-8 shadow-[8px_8px_0px_0px_#000]">
            <div className="text-center space-y-2">
              <div className="inline-block bg-secondary text-white border-2 border-black px-3 py-1 font-bold text-sm mb-2">
                Start Your Subscription
              </div>
              <h1 className="text-4xl font-bold uppercase tracking-tight">Create Account</h1>
              <p className="font-medium text-muted-foreground">Join 400+ families eating well in Erode</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.location.href = "/customer/plans"; }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="font-bold">First Name</Label>
                  <Input data-testid="input-first-name" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="Murugan" />
                </div>
                <div className="space-y-1">
                  <Label className="font-bold">Last Name</Label>
                  <Input data-testid="input-last-name" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="Kumar" />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Email Address</Label>
                <Input data-testid="input-email" type="email" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="murugan@example.com" />
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Phone Number</Label>
                <Input data-testid="input-phone" type="tel" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="+91 9876543210" />
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Password</Label>
                <div className="relative">
                  <Input data-testid="input-password" type={showPass ? "text" : "password"} required className="neo-input h-12 rounded-none border-2 border-black pr-12" placeholder="Min. 8 characters" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <div className="space-y-1">
                <Label className="font-bold">Confirm Password</Label>
                <Input data-testid="input-confirm-password" type="password" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="Repeat password" />
              </div>
              <div className="flex items-start gap-3">
                <Checkbox id="terms" checked={agreed} onCheckedChange={(v) => setAgreed(!!v)} className="border-2 border-black mt-0.5" />
                <label htmlFor="terms" className="text-sm font-medium leading-snug cursor-pointer">
                  I agree to the{" "}
                  <Link href="/terms" className="font-bold text-primary hover:underline">Terms & Conditions</Link>
                  {" "}and{" "}
                  <Link href="/privacy" className="font-bold text-primary hover:underline">Privacy Policy</Link>
                </label>
              </div>
              <Button type="submit" data-testid="btn-register" disabled={!agreed}
                className="neo-btn w-full h-13 py-4 rounded-none bg-secondary text-white border-2 border-black font-bold text-base gap-2 disabled:opacity-50">
                <UserPlus className="h-5 w-5" /> Create Account
              </Button>
            </form>

            <div className="text-center border-t-2 border-black pt-4">
              <p className="font-medium">Already have an account?{" "}
                <Link href="/login" className="font-bold text-primary hover:underline">Login here</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
