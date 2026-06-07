import { PublicLayout } from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm mb-4">Last Updated: June 1, 2025</div>
          <h1 className="text-5xl font-bold uppercase tracking-tight mb-4">Privacy Policy</h1>
          <p className="font-medium text-lg">Annalakshmi Cloud Kitchen is committed to protecting your personal data. This policy explains how we collect, use, and safeguard your information.</p>
        </motion.div>

        <div className="prose max-w-none space-y-8">
          {[
            {
              title: "1. Information We Collect",
              content: `We collect information you provide directly to us when you:\n• Create an account (name, email, phone number)\n• Place or manage a subscription (delivery address, payment details)\n• Contact our support team\n• Respond to surveys or promotions\n\nWe also automatically collect certain information when you use our services, including log data, device information, and location data for delivery purposes.`,
            },
            {
              title: "2. How We Use Your Information",
              content: `We use the information we collect to:\n• Process and manage your food subscriptions\n• Coordinate delivery to your address in Erode\n• Send you service updates, menu notifications, and billing reminders\n• Respond to your inquiries and provide customer support\n• Improve our services and develop new features\n• Comply with legal obligations`,
            },
            {
              title: "3. Information Sharing",
              content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with:\n• Delivery partners (name and address only, for delivery purposes)\n• Payment processors (for secure transaction handling)\n• Service providers who assist our operations, bound by confidentiality agreements\n• Legal authorities if required by law`,
            },
            {
              title: "4. Data Security",
              content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment information is processed through secure, PCI-compliant gateways. We never store your full card details on our servers.`,
            },
            {
              title: "5. Your Rights",
              content: `You have the right to:\n• Access the personal information we hold about you\n• Request correction of inaccurate data\n• Request deletion of your account and associated data\n• Opt out of marketing communications at any time\n• Request a copy of your data in a portable format\n\nTo exercise these rights, contact us at privacy@annalakshmi.com.`,
            },
            {
              title: "6. Cookies",
              content: `We use cookies and similar tracking technologies to improve your experience on our website. You can control cookie settings through your browser preferences. Disabling cookies may affect some functionality of our service.`,
            },
            {
              title: "7. Contact",
              content: `For privacy-related questions or requests:\n\nAnnalakshmi Cloud Kitchen\n17/A, Perundurai Main Road, Erode — 638001\nEmail: privacy@annalakshmi.com\nPhone: +91 9876543210`,
            },
          ].map((section) => (
            <div key={section.title} className="neo-card p-6 border-2 border-black bg-card space-y-3">
              <h2 className="text-xl font-bold">{section.title}</h2>
              <p className="font-medium whitespace-pre-line text-sm leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
