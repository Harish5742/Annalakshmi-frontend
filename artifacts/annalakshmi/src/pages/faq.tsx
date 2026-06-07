import { PublicLayout } from "@/components/layout/PublicLayout";
import { faqItems } from "@/lib/mock-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function FAQ() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-20 space-y-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm">
            Got Questions?
          </div>
          <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tight">FAQ</h1>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            Everything you need to know about Annalakshmi subscriptions, delivery, and food.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }} viewport={{ once: true }}>
                <AccordionItem value={`item-${i}`} className="border-4 border-black bg-card shadow-[4px_4px_0px_0px_#000] px-0">
                  <AccordionTrigger className="px-6 py-5 font-bold text-lg hover:no-underline hover:bg-muted text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 pt-0 font-medium text-base border-t-2 border-black mt-0">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-primary border-4 border-black p-8 shadow-[6px_6px_0px_0px_#000] text-center space-y-4">
          <h2 className="text-2xl font-bold uppercase text-black">Still Need Help?</h2>
          <p className="font-bold text-black">We reply within 2 hours on WhatsApp. Reach out anytime.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="neo-btn h-12 px-8 rounded-none bg-black text-white font-bold">Contact Us</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
