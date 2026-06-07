import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 space-y-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm">
            We're Here to Help
          </div>
          <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight">Contact Us</h1>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            Questions, feedback, or special requests — reach out anytime. We typically respond within 2 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="neo-card p-8 border-4 border-black bg-card space-y-6">
              <h2 className="text-2xl font-bold uppercase">Send a Message</h2>
              {submitted ? (
                <div className="bg-secondary text-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_#000] text-center space-y-2">
                  <div className="text-2xl font-black">Message Sent!</div>
                  <p className="font-bold">We'll reply within 2 hours on WhatsApp or email.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <Label className="font-bold">Your Name</Label>
                    <Input data-testid="input-contact-name" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="Murugan K" />
                  </div>
                  <div className="space-y-1">
                    <Label className="font-bold">Email Address</Label>
                    <Input data-testid="input-contact-email" type="email" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="murugan@example.com" />
                  </div>
                  <div className="space-y-1">
                    <Label className="font-bold">Phone Number</Label>
                    <Input data-testid="input-contact-phone" className="neo-input h-12 rounded-none border-2 border-black" placeholder="+91 9876543210" />
                  </div>
                  <div className="space-y-1">
                    <Label className="font-bold">Subject</Label>
                    <Input data-testid="input-contact-subject" required className="neo-input h-12 rounded-none border-2 border-black" placeholder="Question about subscription..." />
                  </div>
                  <div className="space-y-1">
                    <Label className="font-bold">Message</Label>
                    <Textarea data-testid="input-contact-message" required rows={5} className="neo-input rounded-none border-2 border-black resize-none" placeholder="Tell us how we can help you..." />
                  </div>
                  <Button type="submit" data-testid="btn-contact-submit" className="neo-btn w-full h-12 rounded-none bg-primary text-black border-2 border-black font-bold text-base">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-6">
            {[
              { icon: MapPin, title: "Our Kitchen", content: "17/A, Perundurai Main Road\nNear Sakthi Mills Junction\nErode — 638001, Tamil Nadu" },
              { icon: Phone, title: "Phone & WhatsApp", content: "+91 9876543210\n+91 9876543211 (Admin)" },
              { icon: Mail, title: "Email", content: "support@annalakshmi.com\nadmin@annalakshmi.com" },
              { icon: Clock, title: "Working Hours", content: "Mon–Sat: 5:00 AM – 10:00 PM\nSunday: 5:00 AM – 2:00 PM" },
            ].map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div key={info.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                  className="neo-card p-6 border-2 border-black bg-card flex gap-4">
                  <div className="w-12 h-12 bg-primary border-2 border-black flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-black" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{info.title}</h3>
                    <p className="font-medium whitespace-pre-line text-sm">{info.content}</p>
                  </div>
                </motion.div>
              );
            })}

            <div className="neo-card border-4 border-black bg-[#FFF5E1] p-6 space-y-2">
              <h3 className="font-bold text-lg">Fastest Way to Reach Us</h3>
              <p className="font-medium text-sm">WhatsApp us at <strong>+91 9876543210</strong>. We reply in minutes during working hours. For urgent delivery issues, always use WhatsApp.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </PublicLayout>
  );
}
