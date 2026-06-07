import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle, Download, Home } from "lucide-react";

export default function PaymentSummary() {
  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}
          className="neo-card border-4 border-secondary bg-[#E8F5E9] p-10 shadow-[8px_8px_0px_0px_#2D6A4F] text-center space-y-4">
          <div className="w-20 h-20 bg-secondary border-4 border-black mx-auto flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold uppercase">Payment Successful!</h1>
          <p className="font-medium text-lg">Welcome to the Annalakshmi family. Your Standard plan starts from today.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">Payment Receipt</span>
          </div>
          <div className="divide-y-2 divide-black">
            {[
              { label: "Transaction ID", value: "TXN2025061001" },
              { label: "Plan", value: "Standard Plan" },
              { label: "Billing Period", value: "June 1 – June 30, 2025" },
              { label: "Amount Paid", value: "₹2,499" },
              { label: "Payment Method", value: "UPI (GPay)" },
              { label: "Payment Date", value: "June 7, 2025 at 10:23 AM" },
              { label: "Delivery Address", value: "12, Perundurai Road, Erode — 638001" },
              { label: "Next Billing", value: "July 1, 2025" },
              { label: "Status", value: "PAID" },
            ].map((row) => (
              <div key={row.label} className="px-6 py-4 flex justify-between items-center">
                <span className="font-bold text-sm text-muted-foreground uppercase tracking-wide">{row.label}</span>
                <span className={`font-black text-right ${row.label === "Status" ? "text-secondary bg-[#E8F5E9] border-2 border-black px-3 py-1 text-xs" : "text-base"}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="neo-btn flex-1 h-12 rounded-none bg-primary text-black border-2 border-black font-bold gap-2">
            <Download className="h-4 w-4" /> Download Receipt
          </Button>
          <Link href="/customer/dashboard" className="flex-1">
            <Button variant="outline" className="neo-btn w-full h-12 rounded-none border-2 border-black font-bold gap-2">
              <Home className="h-4 w-4" /> Go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </CustomerLayout>
  );
}
