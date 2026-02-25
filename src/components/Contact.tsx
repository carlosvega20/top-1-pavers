import { Section, SectionHeader } from "./ui/Section";
import { Button } from "./ui/Button";
import { useForm } from "react-hook-form";
import { Upload, Calendar, CheckCircle } from "lucide-react";
import { useState } from "react";

type FormData = {
  name: string;
  address: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  details: string;
  photos: FileList;
};

export function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
        <Section id="contact" className="bg-slate-900 text-white">
            <div className="max-w-md mx-auto text-center py-16">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Request Received!</h3>
                <p className="text-slate-300 mb-8">
                    Thanks for contacting Top 1 Pavers. We'll review your details and call you within 24 hours to schedule your on-site estimate.
                </p>
                <Button onClick={() => setIsSuccess(false)} variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900">
                    Submit Another Request
                </Button>
            </div>
        </Section>
    )
  }

  return (
    <Section id="contact" className="bg-slate-900 text-white">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Get Your Free <span className="text-orange-500">On-Site Estimate</span>
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Ready to upgrade your outdoor space? Fill out the form, and we'll schedule a time to measure your project and give you a precise price.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Fast Scheduling</h4>
                <p className="text-slate-400 text-sm">We often have same-week appointments available for estimates.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
                <CheckCircle className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">No Pressure</h4>
                <p className="text-slate-400 text-sm">Our estimates are educational. We explain the process and give you a written price.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white text-slate-900 p-6 md:p-8 rounded-2xl shadow-xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <input
                  {...register("name", { required: true })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
                {errors.name && <span className="text-red-500 text-xs">Required</span>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <input
                  {...register("phone", { required: true })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                  placeholder="(407) 555-0123"
                />
                {errors.phone && <span className="text-red-500 text-xs">Required</span>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Property Address</label>
              <input
                {...register("address", { required: true })}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                placeholder="123 Paver Lane, Orlando FL"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Project Type</label>
                    <select
                        {...register("projectType")}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none bg-white"
                    >
                        <option value="Driveway">Driveway</option>
                        <option value="Patio">Patio</option>
                        <option value="Pool Deck">Pool Deck</option>
                        <option value="Walkway">Walkway</option>
                        <option value="Repair">Repair/Sealing</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Budget Range</label>
                    <select
                        {...register("budget")}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none bg-white"
                    >
                        <option value="Under $5k">Under $5k</option>
                        <option value="$5k - $10k">$5k - $10k</option>
                        <option value="$10k - $20k">$10k - $20k</option>
                        <option value="$20k+">$20k+</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Photo Upload (Optional)</label>
                <div className="relative">
                    <input 
                        type="file" 
                        {...register("photos")}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        accept="image/*"
                        multiple
                    />
                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center hover:bg-slate-50 transition-colors">
                        <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                        <p className="text-xs text-slate-500">Click to upload photos of your current space</p>
                    </div>
                </div>
            </div>

            <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
              Request Estimate
            </Button>
            
            <p className="text-xs text-center text-slate-400 mt-4">
                We respect your privacy. Your information is never shared.
            </p>
          </form>
        </div>
      </div>
    </Section>
  );
}
