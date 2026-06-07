import { AdminLayout } from "@/components/layout/AdminLayout";
import { motion } from "framer-motion";
import { revenueData, deliveryData, planBreakdown } from "@/lib/mock-data";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid
} from "recharts";

export default function AdminAnalytics() {
  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const avgRevenue = Math.round(totalRevenue / revenueData.length);

  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold uppercase tracking-tight">Revenue & Analytics</h1>
          <p className="font-medium text-muted-foreground mt-1">Business performance overview</p>
        </motion.div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Revenue (6mo)", value: `₹${(totalRevenue/100000).toFixed(1)}L`, color: "#FFF5E1" },
            { label: "Avg Monthly Revenue", value: `₹${(avgRevenue/1000).toFixed(1)}k`, color: "#E8F5E9" },
            { label: "Peak Month", value: "June", color: "#E3F2FD" },
            { label: "Subscription Growth", value: "+59.5%", color: "#FCE4EC" },
          ].map((kpi, i) => (
            <motion.div key={kpi.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="neo-card border-2 border-black p-5" style={{ backgroundColor: kpi.color }}>
              <div className="text-2xl font-black">{kpi.value}</div>
              <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mt-1">{kpi.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Revenue Line Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="neo-card border-4 border-black bg-card overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">Revenue Trend — 6 Months</span>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontWeight: 700 }} />
                <YAxis tick={{ fontWeight: 700 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, "Revenue"]} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#F5A623" strokeWidth={3} dot={{ r: 6, fill: "#F5A623", stroke: "#000", strokeWidth: 2 }} name="Revenue" />
                <Line type="monotone" dataKey="subscriptions" stroke="#2D6A4F" strokeWidth={2} dot={{ r: 4 }} name="Subscriptions" yAxisId={1} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Deliveries Bar Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4">
              <span className="font-bold uppercase tracking-widest text-sm">Deliveries by Day</span>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deliveryData}>
                  <XAxis dataKey="day" tick={{ fontWeight: 700, fontSize: 12 }} />
                  <YAxis tick={{ fontWeight: 700, fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="deliveries" fill="#2D6A4F" stroke="#000" strokeWidth={2} radius={0} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Plan Breakdown Pie */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="neo-card border-4 border-black bg-card overflow-hidden">
            <div className="bg-black text-white px-6 py-4">
              <span className="font-bold uppercase tracking-widest text-sm">Subscription Mix</span>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={planBreakdown} cx="50%" cy="50%" outerRadius={90} dataKey="value" strokeWidth={2} stroke="#000" label={({ name, value }) => `${name}: ${value}%`}>
                    {planBreakdown.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) => [`${v}%`, "Share"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Top Performing Days */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="neo-card border-4 border-black bg-card overflow-hidden">
          <div className="bg-black text-white px-6 py-4">
            <span className="font-bold uppercase tracking-widest text-sm">Most Popular Dishes (This Month)</span>
          </div>
          <div className="divide-y-2 divide-black">
            {[
              { dish: "South Indian Meals (Lunch)", orders: 312, pct: 78 },
              { dish: "Idli & Vada (Breakfast)", orders: 189, pct: 65 },
              { dish: "Chicken Biryani (Sat Lunch)", orders: 167, pct: 58 },
              { dish: "Chapathi & Kurma (Dinner)", orders: 143, pct: 50 },
              { dish: "Curd Rice & Papad", orders: 128, pct: 44 },
            ].map((row, i) => (
              <div key={i} className="px-6 py-4 flex items-center gap-4">
                <span className="text-2xl font-black text-transparent w-8" style={{ WebkitTextStroke: "1px black" }}>{i + 1}</span>
                <div className="flex-1">
                  <p className="font-bold text-sm">{row.dish}</p>
                  <div className="mt-1.5 h-2 bg-muted border border-black">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${row.pct}%` }} transition={{ duration: 0.6, delay: i * 0.1 }}
                      className="h-full bg-primary" />
                  </div>
                </div>
                <span className="font-black text-secondary text-sm">{row.orders}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
