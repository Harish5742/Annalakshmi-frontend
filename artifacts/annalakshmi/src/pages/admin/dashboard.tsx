import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { revenueData, deliveryData, planBreakdown, customers, notifications } from "@/lib/mock-data";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Users, CreditCard, TrendingUp, Truck, ArrowUp } from "lucide-react";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08 } }),
};

export default function AdminDashboard() {
  const stats = [
    { label: "Total Customers", value: "67", change: "+12%", icon: Users, color: "#FFF5E1" },
    { label: "Active Subscriptions", value: "54", change: "+8%", icon: CreditCard, color: "#E8F5E9" },
    { label: "Revenue Today", value: "₹18,940", change: "+22%", icon: TrendingUp, color: "#E3F2FD" },
    { label: "Deliveries Pending", value: "23", change: "-4%", icon: Truck, color: "#FCE4EC" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Admin Dashboard</h1>
          <p className="font-medium text-muted-foreground mt-1">Good morning — here's how Annalakshmi is doing today.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const isPositive = stat.change.startsWith("+");
            return (
              <motion.div key={stat.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}
                className="neo-card border-2 border-black p-5" style={{ backgroundColor: stat.color }}>
                <div className="flex justify-between items-start">
                  <Icon className="h-6 w-6" />
                  <span className={`text-xs font-bold px-2 py-1 border border-black ${isPositive ? "bg-secondary text-white" : "bg-red-200 text-red-800"}`}>
                    {stat.change}
                  </span>
                </div>
                <div className="mt-4 text-3xl font-black">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card col-span-2 overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
              <span className="font-bold uppercase tracking-widest text-sm">Monthly Revenue</span>
              <span className="text-primary text-xs font-bold">Last 6 Months</span>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={revenueData}>
                  <XAxis dataKey="month" tick={{ fontWeight: 700, fontSize: 12 }} />
                  <YAxis tick={{ fontWeight: 700, fontSize: 12 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, "Revenue"]} />
                  <Area type="monotone" dataKey="revenue" stroke="#F5A623" strokeWidth={3} fill="#FFF5E1" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Plan Breakdown */}
          <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4">
              <span className="font-bold uppercase tracking-widest text-sm">Plans Breakdown</span>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={planBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" strokeWidth={2} stroke="#000">
                    {planBreakdown.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [`${v}%`, "Share"]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {planBreakdown.map((p) => (
                  <div key={p.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-black flex-shrink-0" style={{ backgroundColor: p.color }} />
                    <span className="text-xs font-bold">{p.name} {p.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Deliveries Chart + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div custom={6} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4">
              <span className="font-bold uppercase tracking-widest text-sm">Deliveries This Week</span>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={deliveryData}>
                  <XAxis dataKey="day" tick={{ fontWeight: 700, fontSize: 12 }} />
                  <YAxis tick={{ fontWeight: 700, fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="deliveries" fill="#2D6A4F" stroke="#000" strokeWidth={2} radius={0} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Recent Customers */}
          <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
              <span className="font-bold uppercase tracking-widest text-sm">Recent Customers</span>
              <Link href="/admin/customers"><span className="text-primary text-xs font-bold hover:underline">All</span></Link>
            </div>
            <div className="divide-y-2 divide-black">
              {customers.slice(0, 4).map((c) => (
                <div key={c.id} className="px-5 py-3 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-sm">{c.name}</p>
                    <p className="text-xs text-muted-foreground font-medium">{c.plan} Plan</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 border-2 border-black ${c.status === "Active" ? "bg-secondary text-white" : c.status === "Paused" ? "bg-yellow-200" : "bg-red-200"}`}>
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}
