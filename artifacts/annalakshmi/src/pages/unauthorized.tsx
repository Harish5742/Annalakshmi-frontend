import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShieldOff } from "lucide-react";

export default function Unauthorized() {
  return (
    <PublicLayout>
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="text-center space-y-8 max-w-md">
          <div className="w-24 h-24 bg-destructive border-4 border-black mx-auto flex items-center justify-center shadow-[8px_8px_0px_0px_#000]">
            <ShieldOff className="h-12 w-12 text-white" />
          </div>
          <div className="space-y-3">
            <h1 className="text-6xl font-black uppercase tracking-tight">401</h1>
            <h2 className="text-3xl font-bold uppercase">Unauthorized</h2>
            <p className="font-medium text-lg text-muted-foreground">You don't have permission to access this page. Please log in with the correct account.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button className="neo-btn h-12 px-8 rounded-none bg-primary text-black border-2 border-black font-bold">Login</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="neo-btn h-12 px-8 rounded-none font-bold border-2 border-black">Go Home</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
