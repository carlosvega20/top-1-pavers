import { Section, SectionHeader } from "./ui/Section";
import { REVIEWS } from "@/lib/constants";
import { Star } from "lucide-react";

export function Reviews() {
  return (
    <Section id="reviews">
      <SectionHeader
        title="Verified Reviews"
        subtitle="We treat every home like our own. See what your neighbors are saying."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((review, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex gap-1 text-yellow-400 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-slate-700 text-sm leading-relaxed mb-6">
              "{review.text}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                {review.name[0]}
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                <div className="text-xs text-slate-500">{review.location}</div>
              </div>
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                alt="Google" 
                className="w-5 h-5 ml-auto opacity-50"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a 
            href="#" 
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
        >
            Read all 48+ reviews on Google
            <span className="text-lg">→</span>
        </a>
      </div>
    </Section>
  );
}
