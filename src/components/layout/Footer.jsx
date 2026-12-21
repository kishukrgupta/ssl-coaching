import { GraduationCap, Phone, MapPin, Instagram, Lock } from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

export function Footer({ onOpenAdmin }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1829] text-slate-300 border-t border-white/10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Column 1: Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-[16px_16px_16px_0] bg-[#116E63] flex items-center justify-center shadow-md">
                <GraduationCap className="w-6 h-6 text-[#FDA31B]" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {instituteConfig.identity.name}
                </h2>
                <p className="text-xs font-semibold text-[#FDA31B]">
                  Director: {instituteConfig.identity.director.name}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {instituteConfig.identity.tagline}. Dedicated to conceptual
              clarity, regular assessments, and personal academic mentorship.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="inline-block text-sm font-bold uppercase tracking-wider text-white border-b-2 border-[#FDA31B] pb-1">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-[#FDA31B] transition-colors">
                  About Institute
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#FDA31B] transition-colors">
                  Courses &amp; Batches
                </a>
              </li>
              <li>
                <a href="#faculty" className="hover:text-[#FDA31B] transition-colors">
                  Director &amp; Faculty
                </a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-[#FDA31B] transition-colors">
                  Merit &amp; Toppers
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FDA31B] transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#admission" className="hover:text-[#FDA31B] transition-colors">
                  Admission Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="inline-block text-sm font-bold uppercase tracking-wider text-white border-b-2 border-[#FDA31B] pb-1">
              Contact &amp; Social
            </h3>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FDA31B] shrink-0 mt-1" />
                <span>{instituteConfig.contact.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FDA31B] shrink-0" />
                <a
                  href={instituteConfig.contact.telHref}
                  className="hover:text-[#FDA31B] transition-colors"
                >
                  {instituteConfig.contact.primaryPhone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#FDA31B] shrink-0" />
                <a
                  href={instituteConfig.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDA31B] transition-colors"
                >
                  {instituteConfig.social.instagram.handle}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 md:pr-36">
          <p>
            &copy; {year} {instituteConfig.identity.name}, Khagaul, Patna. All
            rights reserved.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[14px_14px_14px_0] bg-white/5 border border-white/15 text-slate-200 hover:text-[#FDA31B] hover:border-[#FDA31B]/50 transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Future Admin Panel Preview</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
