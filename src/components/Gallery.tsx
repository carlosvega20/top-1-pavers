import { Section, SectionHeader } from "./ui/Section";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const PROJECTS = [
  {
    id: 1,
    category: "Driveway",
    title: "Modern Grey Driveway",
    location: "Winter Garden, FL",
    imageBefore: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1621252179027-94459d27d3ee?q=80&w=1000&auto=format&fit=crop",
    quote: "Completely changed the look of our home.",
  },
  {
    id: 2,
    category: "Pool Deck",
    title: "Travertine Pool Deck",
    location: "Windermere, FL",
    imageBefore: "https://images.unsplash.com/photo-1572331165267-854da2b00cc3?q=80&w=1000&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1000&auto=format&fit=crop",
    quote: "Cool on the feet and non-slip. Perfect.",
  },
  {
    id: 3,
    category: "Patio",
    title: "Backyard Oasis",
    location: "Orlando, FL",
    imageBefore: "https://images.unsplash.com/photo-1599691653932-474015802c6c?q=80&w=1000&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
    quote: "We use this space every day now.",
  },
];

export function Gallery() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <Section id="gallery" className="bg-slate-50">
      <SectionHeader
        title="Project Gallery"
        subtitle="Real results from your neighbors. Slide to see the transformation."
      />

      {/* Filters */}
      <div className="flex justify-center gap-2 mb-12 flex-wrap">
        {["All", "Driveway", "Pool Deck", "Patio"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              filter === cat
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200"
            >
              <div className="relative aspect-[4/3] group">
                 {/* Simple Before/After Interaction Hint */}
                 <div className="absolute inset-0 flex">
                    <div className="w-1/2 h-full relative overflow-hidden border-r-2 border-white">
                        <img src={project.imageBefore} alt="Before" className="absolute inset-0 w-[200%] h-full object-cover object-left" />
                        <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">Before</span>
                    </div>
                    <div className="w-1/2 h-full relative overflow-hidden">
                        <img src={project.imageAfter} alt="After" className="absolute inset-0 w-[200%] h-full object-cover object-right -translate-x-1/2" />
                        <span className="absolute top-2 right-2 bg-orange-600 text-white text-xs px-2 py-1 rounded shadow-sm">After</span>
                    </div>
                    {/* Center Handle Visual */}
                    <div className="absolute inset-y-0 left-1/2 w-1 bg-white shadow-lg flex items-center justify-center -translate-x-1/2">
                        <div className="w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center">
                            <div className="flex gap-0.5">
                                <div className="w-0.5 h-3 bg-slate-300"></div>
                                <div className="w-0.5 h-3 bg-slate-300"></div>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h4 className="font-bold text-slate-900">{project.title}</h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                            {project.location}
                        </p>
                    </div>
                    <span className="text-xs font-medium bg-slate-100 px-2 py-1 rounded text-slate-600">
                        {project.category}
                    </span>
                </div>
                <p className="text-sm text-slate-600 italic border-l-2 border-orange-200 pl-3 mt-3">
                    "{project.quote}"
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}
