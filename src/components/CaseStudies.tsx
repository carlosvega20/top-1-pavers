import { Section, SectionHeader } from "./ui/Section";
import { CheckCircle2, ArrowRight } from "lucide-react";

const CASE_STUDIES = [
  {
    title: "The Sinking Driveway Rescue",
    location: "Doctor Phillips, Orlando",
    problem: "A 3-year-old driveway installed by another contractor was sinking in tire tracks due to improper base compaction.",
    solution: "We excavated the affected areas, installed 6 inches of crushed concrete base (compacted in lifts), and re-installed the existing pavers with new edge restraints.",
    result: "A rock-solid driveway that has withstood daily SUV traffic for 2 years with zero movement.",
  },
  {
    title: "Pool Deck Drainage Solution",
    location: "Lake Nona",
    problem: "Water was pooling against the house foundation after heavy rains, threatening to flood the lanai.",
    solution: "We designed a new paver layout with a 1/4 inch per foot slope away from the home and installed a deco-drain channel system connected to the downspouts.",
    result: "Complete water management. Even during tropical storms, the patio remains puddle-free and the home is protected.",
  },
];

export function CaseStudies() {
  return (
    <Section id="case-studies" className="bg-white">
      <SectionHeader
        title="Case Studies"
        subtitle="See how we solve complex hardscape problems."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {CASE_STUDIES.map((study, index) => (
          <div key={index} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">{study.title}</h3>
                <span className="text-xs font-medium bg-white px-3 py-1 rounded-full border border-slate-200 text-slate-500">
                    {study.location}
                </span>
            </div>
            
            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-bold text-red-500 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        The Problem
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed">
                        {study.problem}
                    </p>
                </div>

                <div>
                    <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                        Technical Solution
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed">
                        {study.solution}
                    </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-green-100 bg-green-50/50">
                    <h4 className="text-sm font-bold text-green-700 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        The Result
                    </h4>
                    <p className="text-slate-800 text-sm font-medium">
                        {study.result}
                    </p>
                </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
