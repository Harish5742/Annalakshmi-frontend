import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { motion } from "framer-motion";
import { notifications } from "@/lib/mock-data";
import { Bell, Truck, CreditCard, Tag, Info } from "lucide-react";
import { useState } from "react";

const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string }> = {
  menu: { icon: Bell, color: "text-primary", bg: "#FFF5E1" },
  delivery: { icon: Truck, color: "text-blue-600", bg: "#E3F2FD" },
  billing: { icon: CreditCard, color: "text-secondary", bg: "#E8F5E9" },
  offer: { icon: Tag, color: "text-purple-600", bg: "#F3E8FF" },
  info: { icon: Info, color: "text-gray-600", bg: "#F5F5F5" },
};

export default function Notifications() {
  const [notifs, setNotifs] = useState(notifications);

  function markAllRead() {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
  }

  return (
    <CustomerLayout>
      <div className="max-w-2xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight">Notifications</h1>
            <p className="font-medium text-muted-foreground mt-1">{notifs.filter(n => !n.read).length} unread</p>
          </div>
          <button onClick={markAllRead} className="text-sm font-bold text-primary hover:underline">Mark all read</button>
        </motion.div>

        <div className="space-y-3">
          {notifs.map((n, i) => {
            const config = typeConfig[n.type] || typeConfig.info;
            const Icon = config.icon;
            return (
              <motion.div key={n.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                onClick={() => setNotifs(notifs.map(notif => notif.id === n.id ? { ...notif, read: true } : notif))}
                className={`neo-card border-2 border-black p-5 flex gap-4 cursor-pointer transition-all hover:-translate-y-0.5 ${!n.read ? "border-l-4 border-l-primary" : ""}`}
                style={{ backgroundColor: !n.read ? config.bg : "white" }}>
                <div className={`w-10 h-10 border-2 border-black flex items-center justify-center flex-shrink-0 ${!n.read ? "bg-primary" : "bg-muted"}`}>
                  <Icon className={`h-5 w-5 ${!n.read ? "text-black" : config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-bold">{n.title}</p>
                    {!n.read && <div className="w-2 h-2 bg-primary border border-black rounded-full flex-shrink-0 mt-1.5" />}
                  </div>
                  <p className="font-medium text-sm text-muted-foreground mt-1">{n.message}</p>
                  <p className="text-xs font-bold text-muted-foreground mt-2">{n.time}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </CustomerLayout>
  );
}
