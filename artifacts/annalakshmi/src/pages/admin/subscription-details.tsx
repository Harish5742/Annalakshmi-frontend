import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { subscriptions, subscriptionHistory } from "@/lib/mock-data";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AdminSubscriptionDetails() {
  const params = useParams<{ id: string }>();
  const sub = subscriptions.find(s => s.id === params.id) || subscriptions[0];

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <Link href="/admin/subscriptions">
            <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">Subscription Details</h1>
            <p className="font-medium text-muted-foreground">ID: {sub.id}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-8 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">{sub.customerName}</h2>
              <p className="font-medium text-muted-foreground">Customer ID: {sub.customerId}</p>
            </div>
            <span className={`text-sm font-bold px-3 py-1 border-2 border-black ${sub.status === "Active" ? "bg-secondary text-white" : "bg-yellow-200"}`}>{sub.status}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t-2 border-black">
            {[
              { label: "Plan", value: sub.plan },
              { label: "Monthly Amount", value: `₹${sub.amount.toLocaleString()}` },
              { label: "Start Date", value: sub.startDate },
              { label: "Next Billing", value: sub.nextBilling },
              { label: "Total Deliveries", value: `${sub.deliveries}` },
              { label: "Delivery Address", value: sub.address },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.label}</p>
                <p className="font-black mt-1">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-4 border-t-2 border-black flex-wrap">
            <Button className="neo-btn h-10 px-6 rounded-none bg-yellow-200 text-black border-2 border-black font-bold text-sm">Pause</Button>
            <Button className="neo-btn h-10 px-6 rounded-none bg-primary text-black border-2 border-black font-bold text-sm">Change Plan</Button>
            <Button className="neo-btn h-10 px-6 rounded-none bg-red-200 text-red-900 border-2 border-black font-bold text-sm">Cancel Subscription</Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black overflow-hidden">
          <div className="bg-black text-white px-6 py-4"><span className="font-bold uppercase tracking-widest text-sm">Payment History</span></div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-muted border-b-2 border-black">
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Period</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Amount</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Txn ID</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Status</th>
              </tr></thead>
              <tbody className="divide-y-2 divide-black">
                {subscriptionHistory.map((h) => (
                  <tr key={h.id} className="bg-card hover:bg-muted">
                    <td className="px-5 py-4 font-medium text-sm">{h.startDate} – {h.endDate}</td>
                    <td className="px-5 py-4 font-black text-secondary">₹{h.amount.toLocaleString()}</td>
                    <td className="px-5 py-4 font-mono text-xs">{h.txnId}</td>
                    <td className="px-5 py-4"><span className="bg-secondary text-white text-xs font-bold px-2 py-1 border-2 border-black">{h.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
