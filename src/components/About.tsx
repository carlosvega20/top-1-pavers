import { Section, SectionHeader } from "./ui/Section";
import { Award, Users } from "lucide-react";

export function About() {
  return (
    <Section id="about" className="bg-slate-50">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
            <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-100 rounded-full -z-10"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-slate-200 rounded-full -z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                    alt="Owner of Top 1 Pavers" 
                    className="rounded-2xl shadow-xl w-full object-cover aspect-[4/5]"
                />
                <div className="absolute bottom-6 left-6 bg-white p-4 rounded-lg shadow-lg max-w-xs">
                    <p className="font-bold text-slate-900">Mike Johnson</p>
                    <p className="text-xs text-slate-500">Owner & Lead Contractor</p>
                </div>
            </div>
        </div>
        
        <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Not Just Contractors. <br/>
                <span className="text-orange-600">We're Your Neighbors.</span>
            </h2>
            
            <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                    I started Top 1 Pavers with a simple mission: to raise the standard of hardscape installation in Central Florida. Too often, I saw driveways sinking after just a few months because contractors cut corners on the base.
                </p>
                <p>
                    Born and raised in Orlando, I know our soil conditions better than anyone. We don't just lay pavers; we engineer a foundation that withstands our heavy rains and sandy ground.
                </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <Award className="w-8 h-8 text-orange-600 mb-3" />
                    <h4 className="font-bold text-slate-900 mb-1">ICPI Certified</h4>
                    <p className="text-xs text-slate-500">Certified Concrete Paver Installer</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <Users className="w-8 h-8 text-orange-600 mb-3" />
                    <h4 className="font-bold text-slate-900 mb-1">Family Owned</h4>
                    <p className="text-xs text-slate-500">3rd Generation Floridian</p>
                </div>
            </div>
        </div>
      </div>
    </Section>
  );
}
