import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Mail, ArrowLeft } from "lucide-react";

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <PublicLayout>
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="w-full max-w-md">
          <div className="neo-card border-4 border-black bg-card p-8 md:p-10 space-y-8 shadow-[8px_8px_0px_0px_#000]">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-primary border-4 border-black mx-auto flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
                <Mail className="h-8 w-8 text-black" />
              </div>
              <h1 className="text-4xl font-bold uppercase tracking-tight">Forgot Password</h1>
              <p className="font-medium text-muted-foreground">Enter your email and we'll send you a reset link.</p>
            </div>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-secondary text-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_#000] text-center space-y-3">
                <div className="text-2xl font-black">Email Sent!</div>
                <p className="font-bold text-sm">Check your inbox for the password reset link. It expires in 30 minutes.</p>
              </motion.div>
            ) : (
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div className="space-y-1">
                  <Label className="font-bold">Email Address</Label>
                  <Input data-testid="input-email" type="email" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="murugan@example.com" />
                </div>
                <Button type="submit" data-testid="btn-reset" className="neo-btn w-full h-12 rounded-none bg-primary text-black border-2 border-black font-bold text-base">
                  Send Reset Link
                </Button>
              </form>
            )}

            <Link href="/login" className="flex items-center justify-center gap-2 font-bold text-sm hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Login
            </Link>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
