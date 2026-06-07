import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";

export default function Terms() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm mb-4">Last Updated: June 1, 2025</div>
          <h1 className="text-5xl font-bold uppercase tracking-tight mb-4">Terms & Conditions</h1>
          <p className="font-medium text-lg">By subscribing to Annalakshmi Cloud Kitchen services, you agree to the following terms.</p>
        </motion.div>

        <div className="space-y-6">
          {[
            { title: "1. Service Description", content: "Annalakshmi Cloud Kitchen provides home-style Tamil meals delivered to subscribers in Erode, Tamil Nadu. Subscription plans are billed monthly and include meal delivery as specified in the chosen plan." },
            { title: "2. Subscription & Billing", content: "Subscriptions are billed monthly in advance. Billing occurs on the 1st of each month. If you subscribe mid-month, you will be billed a pro-rated amount for the remaining days. Auto-renewal is enabled by default and can be disabled from your account dashboard." },
            { title: "3. Cancellation Policy", content: "Subscribers may cancel their subscription at any time from their account dashboard. Cancellations made before the 25th of the current month will not be charged for the next month. Cancellations after the 25th will take effect from the month following the next billing cycle." },
            { title: "4. Pausing Your Subscription", content: "Subscribers may pause their subscription for up to 7 days per month. Pause requests must be submitted at least 2 days in advance. Billing adjustments for paused days will be credited to the next invoice." },
            { title: "5. Delivery Terms", content: "We deliver within Erode city and surrounding areas within 15 km of our kitchen. Delivery times may vary slightly due to traffic or weather. We guarantee delivery within a 90-minute window of the scheduled time. We are not responsible for delays caused by circumstances beyond our control." },
            { title: "6. Quality Guarantee", content: "All meals are prepared fresh daily in our FSSAI-certified kitchen. If you are unsatisfied with the quality of a meal, report it within 2 hours of delivery with a photo for a credit or replacement. We do not offer refunds for subjective taste preferences." },
            { title: "7. Prohibited Uses", content: "You may not: share subscription meals with non-subscribers commercially; resell Annalakshmi meals; provide false delivery information; abuse the pause or cancellation policies; or engage in any activity that disrupts our delivery operations." },
            { title: "8. Changes to Service", content: "We reserve the right to modify menus, pricing, and service terms with 7 days' notice via email or app notification. Continued use of the service after notice constitutes acceptance of the new terms." },
            { title: "9. Contact", content: "For service inquiries:\nAnnalakshmi Cloud Kitchen\n17/A, Perundurai Main Road, Erode — 638001\nsupport@annalakshmi.com | +91 9876543210" },
          ].map((s) => (
            <div key={s.title} className="neo-card p-6 border-2 border-black bg-card space-y-2">
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="font-medium text-sm leading-relaxed whitespace-pre-line">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
