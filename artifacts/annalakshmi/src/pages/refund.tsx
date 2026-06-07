import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";

export default function Refund() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm mb-4">Last Updated: June 1, 2025</div>
          <h1 className="text-5xl font-bold uppercase tracking-tight mb-4">Refund Policy</h1>
          <p className="font-medium text-lg">We want you to be completely satisfied. Here's how our refund process works.</p>
        </motion.div>

        <div className="space-y-6">
          {[
            { title: "Eligible Refund Situations", content: "You are eligible for a full or partial refund in the following cases:\n• Meal was not delivered despite being marked as delivered\n• Meal quality was severely compromised (spoiled, foreign object found)\n• Duplicate charge or billing error\n• Cancellation before the service month begins\n• Service not available in your area after subscription", color: "#E8F5E9" },
            { title: "Non-Refundable Situations", content: "We do not provide refunds for:\n• Subjective dissatisfaction with taste or spice level\n• Meals not collected when delivery was attempted twice\n• Plan changes mid-month\n• Paused days already credited\n• Promotional or discounted subscriptions", color: "#FCE4EC" },
            { title: "How to Claim a Refund", content: "To claim a refund:\n1. Report the issue within 2 hours of delivery via WhatsApp (+91 9876543210) or email (support@annalakshmi.com)\n2. Provide your order ID and a photo of the issue (for quality complaints)\n3. Our team will review within 24 hours\n4. Approved refunds are processed within 5–7 business days to your original payment method", color: "#E3F2FD" },
            { title: "Cancellation Refunds", content: "If you cancel your subscription:\n• Before billing cycle begins: Full refund\n• Within first 3 days of month: 80% refund for remaining days\n• Day 4–15: 50% refund for remaining days\n• After day 15: No refund for current month; cancellation applies from next month", color: "#FFF5E1" },
            { title: "Processing Time", content: "Refunds are processed within 5–7 business days after approval. The time for the amount to reflect in your account depends on your bank or payment provider (usually 3–5 additional business days)." },
          ].map((s) => (
            <div key={s.title} className="neo-card p-6 border-2 border-black space-y-2" style={{ backgroundColor: s.color || "white" }}>
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="font-medium text-sm leading-relaxed whitespace-pre-line">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary border-4 border-black p-8 shadow-[6px_6px_0px_0px_#000] text-center space-y-3">
          <h2 className="text-2xl font-bold uppercase text-black">Questions About a Refund?</h2>
          <p className="font-bold text-black">Contact us immediately — we're here to make it right.</p>
          <p className="font-medium text-black text-sm">WhatsApp: +91 9876543210 | Email: support@annalakshmi.com</p>
        </div>
      </div>
    </PublicLayout>
  );
}
