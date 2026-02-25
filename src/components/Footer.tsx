import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4 text-white">
               <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center font-bold">T1</div>
               <span className="font-bold text-lg">Top 1 Pavers</span>
            </div>
            <p className="text-sm mb-6">
              Orlando's trusted choice for engineered paver installations. Built to last, backed by warranty.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500">Driveway Pavers</a></li>
              <li><a href="#" className="hover:text-orange-500">Pool Decks</a></li>
              <li><a href="#" className="hover:text-orange-500">Patios & Walkways</a></li>
              <li><a href="#" className="hover:text-orange-500">Repairs & Sealing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#process" className="hover:text-orange-500">Our Process</a></li>
              <li><a href="#gallery" className="hover:text-orange-500">Project Gallery</a></li>
              <li><a href="#reviews" className="hover:text-orange-500">Reviews</a></li>
              <li><a href="#contact" className="hover:text-orange-500">Get a Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-600 shrink-0" />
                <span>Serving Orlando, Winter Garden, Windermere, and Clermont.</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-600 shrink-0" />
                <a href="tel:+14075550123" className="hover:text-white">(407) 555-0123</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-600 shrink-0" />
                <a href="mailto:info@top1pavers.com" className="hover:text-white">info@top1pavers.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Top 1 Pavers. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
