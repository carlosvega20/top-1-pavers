import { motion } from "motion/react";
import { Button } from "./ui/Button";
import { CheckCircle, ShieldCheck, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1621252179027-94459d27d3ee?q=80&w=2070&auto=format&fit=crop"
          alt="Beautiful paver driveway in Orlando"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 text-orange-400 text-sm font-medium mb-6">
              <MapPin className="w-4 h-4" />
              Serving Orlando & Central Florida
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Orlando’s Technical <span className="text-orange-500">Paver Contractors</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
              Durable driveways, patios, and pool decks. We use engineered base prep and offer a 2-year workmanship warranty for installations that last.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Request Free On-site Estimate
              </Button>
              <Button variant="outline" size="lg" className="border-slate-600 text-white hover:bg-slate-800 hover:text-white" onClick={() => window.location.href = 'tel:+14075550123'}>
                Call (407) 555-0123
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm font-medium text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                Licensed & Insured
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                2-Year Warranty
              </div>
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {"★★★★★"}
                </div>
                5.0 Google Rating
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
