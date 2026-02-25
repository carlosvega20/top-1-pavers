import { Section, SectionHeader } from "./ui/Section";
import { SERVICES } from "@/lib/constants";
import { motion } from "motion/react";
import { Clock, DollarSign } from "lucide-react";

export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        title="Our Services"
        subtitle="Specializing in residential hardscapes. From new installations to repairs."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white p-6 rounded-xl border border-slate-200 hover:border-orange-200 hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <service.icon className="w-6 h-6" />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
            <p className="text-slate-600 text-sm mb-6 min-h-[60px]">
              {service.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {service.timeline}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-slate-100 px-2 py-1 rounded">
                <DollarSign className="w-3.5 h-3.5" />
                {service.price}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
