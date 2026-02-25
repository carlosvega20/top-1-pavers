import { Section, SectionHeader } from "./ui/Section";
import { PROCESS_STEPS } from "@/lib/constants";
import { motion } from "motion/react";

export function Process() {
  return (
    <Section id="process" className="bg-slate-50">
      <SectionHeader
        title="Our Technical Process"
        subtitle="We don't cut corners. Our 4-step installation process ensures your pavers won't sink, shift, or spread."
      />

      <div className="grid md:grid-cols-4 gap-8">
        {PROCESS_STEPS.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            {/* Connector Line */}
            {index < PROCESS_STEPS.length - 1 && (
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-slate-200 -z-10" />
            )}

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full relative z-10">
              <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white mb-6 mx-auto shadow-md">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 text-center mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 text-center text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Technical Graphic Placeholder */}
      <div className="mt-16 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-4">The "Top 1" Standard</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold shrink-0">1</span>
                <span><strong>6-8" Compacted Subgrade:</strong> We stabilize the native soil before adding base.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold shrink-0">2</span>
                <span><strong>4-6" Crushed Concrete Base:</strong> Engineered for Florida's sandy soil and heavy rains.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold shrink-0">3</span>
                <span><strong>1" Bedding Sand:</strong> Screeded perfectly level for a smooth finish.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-700">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold shrink-0">4</span>
                <span><strong>Concrete Edge Restraint:</strong> Troweled concrete edges prevent spreading (unlike plastic).</span>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full h-64 bg-slate-100 rounded-xl flex items-center justify-center relative overflow-hidden">
             <img 
                src="https://images.unsplash.com/photo-1592766352934-2e533c35397d?q=80&w=1000&auto=format&fit=crop" 
                alt="Paver cross section diagram"
                className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                 <span className="bg-black/50 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Cross-Section Diagram</span>
             </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
