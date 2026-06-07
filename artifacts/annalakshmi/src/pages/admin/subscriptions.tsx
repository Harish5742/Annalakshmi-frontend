import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { subscriptions } from "@/lib/mock-data";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Search, Eye } from "lucide-react";
import { useState } from "react";

const statusColors: Record<string, string> = {
  Active: "bg-secondary text-white",
  Paused: "bg-yellow-200 text-yellow-900",
  Cancelled: "bg-red-200 text-red-900",
};

export default function AdminSubscriptions() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = subscriptions
    .filter(s => filter === "All" || s.status === filter)
    .filter(s => s.customerName.toLowerCase().includes(query.toLowerCase()) || s.plan.toLowerCase().includes(query.toLowerCase()));

  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Subscriptions</h1>
          <p className="font-medium text-muted-foreground mt-1">{subscriptions.length} total subscriptions</p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap">
          {["All", "Active", "Paused", "Cancelled"].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-5 py-2 font-bold border-2 border-black text-sm uppercase transition-all ${filter === f ? "bg-black text-white shadow-[3px_3px_0px_0px_#F5A623]" : "bg-card hover:bg-muted"}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search by customer or plan..." className="neo-input h-12 rounded-none border-2 border-black pl-10" />
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-black text-white">
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Customer</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Plan</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Status</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest hidden md:table-cell">Next Billing</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest hidden md:table-cell">Amount</th>
                <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Actions</th>
              </tr></thead>
              <tbody className="divide-y-2 divide-black">
                {filtered.map((s, i) => (
                  <motion.tr key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="bg-card hover:bg-muted transition-colors">
                    <td className="px-5 py-4 font-bold text-sm">{s.customerName}</td>
                    <td className="px-5 py-4"><span className="bg-muted border-2 border-black px-2 py-1 text-xs font-bold">{s.plan}</span></td>
                    <td className="px-5 py-4"><span className={`text-xs font-bold px-2 py-1 border-2 border-black ${statusColors[s.status]}`}>{s.status}</span></td>
                    <td className="px-5 py-4 font-medium text-sm hidden md:table-cell">{s.nextBilling}</td>
                    <td className="px-5 py-4 font-black text-secondary hidden md:table-cell">₹{s.amount.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <Link href={`/admin/subscriptions/${s.id}`}>
                        <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-primary">
                          <Eye className="h-4 w-4" />
                        </button>
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
