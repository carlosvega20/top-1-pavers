import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  dark?: boolean;
}

export function Section({ id, className, children, dark = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24 px-4 md:px-8",
        dark ? "bg-slate-900 text-white" : "bg-white text-slate-900",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  center = true,
  dark = false,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12", center && "text-center")}
    >
      <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", dark ? "text-white" : "text-slate-900")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-lg max-w-2xl mx-auto", dark ? "text-slate-300" : "text-slate-600")}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
