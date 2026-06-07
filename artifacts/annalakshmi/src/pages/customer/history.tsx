import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { subscriptionHistory } from "@/lib/mock-data";
import { Download } from "lucide-react";

export default function SubscriptionHistory() {
  return (
    <CustomerLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Subscription History</h1>
          <p className="font-medium text-muted-foreground mt-1">All your past subscriptions and payments</p>
        </motion.div>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: "Total Spent", value: "₹8,496" },
            { label: "Active Months", value: "4" },
            { label: "Meals Enjoyed", value: "168" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="neo-card border-2 border-black bg-primary p-5 text-black">
              <div className="text-3xl font-black">{s.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">Payment History</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted border-b-2 border-black">
                  <th className="px-6 py-3 text-left font-bold text-xs uppercase tracking-widest">Plan</th>
                  <th className="px-6 py-3 text-left font-bold text-xs uppercase tracking-widest">Period</th>
                  <th className="px-6 py-3 text-left font-bold text-xs uppercase tracking-widest">Amount</th>
                  <th className="px-6 py-3 text-left font-bold text-xs uppercase tracking-widest">Status</th>
                  <th className="px-6 py-3 text-left font-bold text-xs uppercase tracking-widest">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black">
                {subscriptionHistory.map((h, i) => (
                  <motion.tr key={h.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}
                    className="bg-card hover:bg-muted transition-colors">
                    <td className="px-6 py-4 font-bold">{h.plan}</td>
                    <td className="px-6 py-4 font-medium text-sm">{h.startDate} – {h.endDate}</td>
                    <td className="px-6 py-4 font-black text-secondary">₹{h.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="bg-secondary text-white text-xs font-bold px-3 py-1 border-2 border-black">{h.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="flex items-center gap-1 text-xs font-bold hover:text-primary transition-colors">
                        <Download className="h-3 w-3" /> PDF
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}
