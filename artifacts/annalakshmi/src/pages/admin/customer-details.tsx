import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { customers, subscriptionHistory } from "@/lib/mock-data";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";

export default function AdminCustomerDetails() {
  const params = useParams<{ id: string }>();
  const customer = customers.find(c => c.id === params.id) || customers[0];

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <Link href="/admin/customers">
            <button className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">{customer.name}</h1>
            <p className="font-medium text-muted-foreground">Customer ID: {customer.id}</p>
          </div>
        </motion.div>

        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black bg-card p-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="w-20 h-20 bg-primary border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
              <span className="text-4xl font-black">{customer.name[0]}</span>
            </div>
            <div className="space-y-2 flex-1">
              <h2 className="text-2xl font-bold">{customer.name}</h2>
              <div className="flex flex-wrap gap-4">
                <span className="flex items-center gap-2 font-medium text-sm"><Mail className="h-4 w-4" />{customer.email}</span>
                <span className="flex items-center gap-2 font-medium text-sm"><Phone className="h-4 w-4" />{customer.phone}</span>
                <span className="flex items-center gap-2 font-medium text-sm"><MapPin className="h-4 w-4" />{customer.address}</span>
              </div>
            </div>
            <span className={`text-sm font-bold px-3 py-1 border-2 border-black ${customer.status === "Active" ? "bg-secondary text-white" : customer.status === "Paused" ? "bg-yellow-200" : "bg-red-200"}`}>
              {customer.status}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-6 border-t-2 border-black">
            {[
              { label: "Current Plan", value: customer.plan },
              { label: "Member Since", value: customer.joinDate },
              { label: "Next Billing", value: customer.nextBilling },
              { label: "Total Spent", value: `₹${customer.totalSpent.toLocaleString()}` },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.label}</p>
                <p className="font-black text-lg mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Subscription History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">Subscription History</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-muted border-b-2 border-black">
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Plan</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Period</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Amount</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Status</th>
              </tr></thead>
              <tbody className="divide-y-2 divide-black">
                {subscriptionHistory.map((h) => (
                  <tr key={h.id} className="bg-card hover:bg-muted">
                    <td className="px-5 py-4 font-bold text-sm">{h.plan}</td>
                    <td className="px-5 py-4 font-medium text-sm">{h.startDate} – {h.endDate}</td>
                    <td className="px-5 py-4 font-black text-secondary">₹{h.amount.toLocaleString()}</td>
                    <td className="px-5 py-4"><span className="bg-secondary text-white text-xs font-bold px-2 py-1 border-2 border-black">{h.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Admin Notes */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="neo-card border-4 border-black bg-card p-6 space-y-4">
          <h3 className="text-xl font-bold uppercase">Admin Notes</h3>
          <textarea className="w-full neo-input border-2 border-black p-3 text-sm font-medium rounded-none resize-none h-24"
            placeholder="Add internal notes about this customer..." />
          <div className="flex gap-3">
            <Button className="neo-btn h-10 px-6 rounded-none bg-primary text-black border-2 border-black font-bold text-sm">Save Note</Button>
            <Button variant="outline" className="neo-btn h-10 px-6 rounded-none border-2 border-black font-bold text-sm bg-red-50 text-red-700">Suspend Account</Button>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
