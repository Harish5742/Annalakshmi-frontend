import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { MapPin, Clock, Award, Heart } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.4 } }),
};

export default function About() {
  const team = [
    { name: "Meenakshi Ammal", role: "Head Chef & Founder", desc: "30 years of traditional Tamil cooking. Started Annalakshmi from her home kitchen in 2018.", bg: "#FFF5E1" },
    { name: "Suresh Kumar", role: "Operations Manager", desc: "Ensures every meal reaches you hot and on time. Manages our fleet of 12 delivery partners.", bg: "#E8F5E9" },
    { name: "Priyanka R", role: "Nutrition Consultant", desc: "Designs balanced menus keeping traditional flavours intact while meeting modern health standards.", bg: "#E3F2FD" },
  ];

  const values = [
    { icon: Heart, title: "Made with Love", desc: "Every recipe passed down through generations. We cook like it's for our own family." },
    { icon: Award, title: "FSSAI Certified", desc: "Our kitchen meets the highest food safety standards. Inspected and certified every year." },
    { icon: MapPin, title: "Local & Fresh", desc: "Vegetables sourced daily from Erode market. No frozen ingredients, ever." },
    { icon: Clock, title: "Always On Time", desc: "We respect your schedule. Our on-time delivery rate is 97.8% over 3 years." },
  ];

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 space-y-20">
        {/* Hero */}
        <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm">
              Est. 2018 — Erode, Tamil Nadu
            </div>
            <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight leading-tight">
              Our Story
            </h1>
            <p className="text-lg font-medium leading-relaxed">
              Annalakshmi began as a small tiffin service in Meenakshi Ammal's kitchen on Perundurai Road. Word spread fast — by 2019, we had 50 regular subscribers. Today, we serve over 400 families across Erode every single day.
            </p>
            <p className="text-lg font-medium leading-relaxed">
              Our name honours Goddess Annapoorna — the giver of food and nourishment. That's our purpose: to give wholesome, home-style Tamil meals to every household in Erode.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square bg-primary border-4 border-black shadow-[8px_8px_0px_0px_#000] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80" alt="Kitchen" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000]">
              <div className="text-4xl font-black">400+</div>
              <div className="font-bold text-sm">Families Served Daily</div>
            </div>
          </div>
        </motion.section>

        {/* Values */}
        <section className="space-y-10">
          <h2 className="text-4xl font-bold uppercase tracking-tight text-center">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                  className="neo-card p-6 space-y-4 bg-card">
                  <div className="w-12 h-12 bg-primary border-2 border-black flex items-center justify-center shadow-sm">
                    <Icon className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-bold">{v.title}</h3>
                  <p className="font-medium text-muted-foreground">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Team */}
        <section className="space-y-10">
          <h2 className="text-4xl font-bold uppercase tracking-tight text-center">Meet the Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div key={member.name} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                className="neo-card p-8 text-center space-y-4" style={{ backgroundColor: member.bg }}>
                <div className="w-20 h-20 rounded-full border-4 border-black bg-background mx-auto flex items-center justify-center">
                  <span className="text-3xl font-black">{member.name[0]}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <span className="inline-block bg-primary text-black font-bold text-xs px-3 py-1 border border-black mt-1">{member.role}</span>
                </div>
                <p className="font-medium text-sm">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="border-4 border-black bg-primary p-8 md:p-12 shadow-[8px_8px_0px_0px_#000]">
          <h2 className="text-3xl font-bold uppercase text-center mb-10 text-black">By the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-black">
            {[
              { num: "6+", label: "Years in Operation" },
              { num: "400+", label: "Daily Subscribers" },
              { num: "97.8%", label: "On-Time Delivery" },
              { num: "12", label: "Delivery Partners" },
            ].map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="text-5xl font-black">{stat.num}</div>
                <div className="font-bold text-sm uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Location */}
        <section className="space-y-6">
          <h2 className="text-4xl font-bold uppercase tracking-tight">Find Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="neo-card p-6 bg-card space-y-3">
                <div className="flex items-center gap-3 font-bold text-lg"><MapPin className="h-5 w-5 text-primary" /> Our Kitchen</div>
                <p className="font-medium">17/A, Perundurai Main Road,<br />Near Sakthi Mills Junction,<br />Erode — 638001, Tamil Nadu.</p>
              </div>
              <div className="neo-card p-6 bg-card space-y-3">
                <div className="flex items-center gap-3 font-bold text-lg"><Clock className="h-5 w-5 text-primary" /> Kitchen Hours</div>
                <p className="font-medium">Mon–Sat: 5:00 AM – 10:00 PM<br />Sunday: 5:00 AM – 2:00 PM</p>
              </div>
            </div>
            <div className="neo-card p-0 overflow-hidden h-64 md:h-auto border-4 border-black bg-muted flex items-center justify-center">
              <div className="text-center space-y-2 p-8">
                <MapPin className="h-12 w-12 text-primary mx-auto" />
                <p className="font-bold text-lg">Erode, Tamil Nadu</p>
                <p className="font-medium text-sm text-muted-foreground">Delivering across Erode city & surroundings</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
