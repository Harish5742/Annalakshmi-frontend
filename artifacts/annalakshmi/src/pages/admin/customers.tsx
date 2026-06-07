import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { customers } from "@/lib/mock-data";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Eye, Pencil } from "lucide-react";
import { useState } from "react";

export default function AdminCustomers() {
  const [query, setQuery] = useState("");
  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.email.toLowerCase().includes(query.toLowerCase()) ||
    c.plan.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">Customers</h1>
            <p className="font-medium text-muted-foreground mt-1">{customers.length} total customers</p>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Active", value: customers.filter(c => c.status === "Active").length, color: "#E8F5E9" },
            { label: "Paused", value: customers.filter(c => c.status === "Paused").length, color: "#FFF5E1" },
            { label: "Cancelled", value: customers.filter(c => c.status === "Cancelled").length, color: "#FCE4EC" },
          ].map((s) => (
            <div key={s.label} className="neo-card border-2 border-black p-5 text-center" style={{ backgroundColor: s.color }}>
              <div className="text-3xl font-black">{s.value}</div>
              <div className="text-xs font-bold uppercase tracking-wide mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input data-testid="input-search-customers" value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search by name, email or plan..." className="neo-input h-12 rounded-none border-2 border-black pl-10" />
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="neo-card border-4 border-black overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-black text-white">
                  <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Name</th>
                  <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest hidden md:table-cell">Email</th>
                  <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Plan</th>
                  <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Status</th>
                  <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest hidden lg:table-cell">Total Spent</th>
                  <th className="px-5 py-3 text-left font-bold text-xs uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black">
                {filtered.map((c, i) => (
                  <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="bg-card hover:bg-muted transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary border-2 border-black flex items-center justify-center font-black text-sm flex-shrink-0">
                          {c.name[0]}
                        </div>
                        <span className="font-bold text-sm">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-sm hidden md:table-cell">{c.email}</td>
                    <td className="px-5 py-4">
                      <span className="bg-muted border-2 border-black px-2 py-1 text-xs font-bold">{c.plan}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-bold px-2 py-1 border-2 border-black ${c.status === "Active" ? "bg-secondary text-white" : c.status === "Paused" ? "bg-yellow-200" : "bg-red-200"}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-black text-secondary hidden lg:table-cell">₹{c.totalSpent.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Link href={`/admin/customers/${c.id}`}>
                          <button data-testid={`btn-view-customer-${c.id}`} className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-primary transition-colors">
                            <Eye className="h-4 w-4" />
                          </button>
                        </Link>
                        <button className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-muted transition-colors">
                          <Pencil className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center font-bold text-muted-foreground">No customers match your search.</div>
          )}
        </motion.div>
      </div>
    </AdminLayout>
  );
}
