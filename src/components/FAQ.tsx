import { FAQS } from "@/lib/constants";
import { Section, SectionHeader } from "./ui/Section";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-white">
      <SectionHeader title="Common Questions" center />
      
      <div className="max-w-3xl mx-auto">
        {FAQS.map((faq, index) => (
          <div key={index} className="mb-4 border-b border-slate-100 last:border-0">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between py-4 text-left focus:outline-none group"
            >
              <span className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-slate-400 transition-transform duration-300",
                  openIndex === index && "rotate-180 text-orange-600"
                )}
              />
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="pb-4 text-slate-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}
