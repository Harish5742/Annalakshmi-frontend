import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function Login() {
  const [showPass, setShowPass] = useState(false);

  return (
    <PublicLayout>
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="w-full max-w-md">
          <div className="neo-card border-4 border-black bg-card p-8 md:p-10 space-y-8 shadow-[8px_8px_0px_0px_#000]">
            <div className="text-center space-y-2">
              <div className="inline-block bg-primary text-black border-2 border-black px-3 py-1 font-bold text-sm mb-2">
                Welcome Back
              </div>
              <h1 className="text-4xl font-bold uppercase tracking-tight">Login</h1>
              <p className="font-medium text-muted-foreground">Access your Annalakshmi account</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.location.href = "/customer/dashboard"; }}>
              <div className="space-y-1">
                <Label className="font-bold">Email Address</Label>
                <Input data-testid="input-email" type="email" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="murugan@example.com" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <Label className="font-bold">Password</Label>
                  <Link href="/forgot-password" className="text-sm font-bold text-primary hover:underline">Forgot Password?</Link>
                </div>
                <div className="relative">
                  <Input data-testid="input-password" type={showPass ? "text" : "password"} required className="neo-input h-12 rounded-none border-2 border-black pr-12" placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <Button type="submit" data-testid="btn-login" className="neo-btn w-full h-13 py-4 rounded-none bg-primary text-black border-2 border-black font-bold text-base gap-2">
                <LogIn className="h-5 w-5" /> Login to Account
              </Button>
            </form>

            <div className="text-center space-y-3">
              <div className="border-t-2 border-black pt-4">
                <p className="font-medium">Don't have an account?{" "}
                  <Link href="/register" className="font-bold text-primary hover:underline">Register here</Link>
                </p>
              </div>
              <Link href="/admin/dashboard">
                <div className="text-xs font-bold text-muted-foreground hover:underline cursor-pointer">Admin Login</div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
