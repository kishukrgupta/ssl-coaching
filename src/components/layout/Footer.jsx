import { GraduationCap, Phone, MapPin, Instagram, Lock } from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

export function Footer({ onOpenAdmin }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060E1C] text-slate-300 border-t border-[#D4AF37]/25 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F213E] border border-[#D4AF37]/50 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-[#F3D06B]" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {instituteConfig.identity.name}
                </h2>
                <p className="text-xs text-[#F3D06B]">
                  Director: {instituteConfig.identity.director.name}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {instituteConfig.identity.tagline}. Dedicated to conceptual
              clarity, regular assessments, and personal academic mentorship.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F3D06B]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Institute
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  Courses &amp; Batches
                </a>
              </li>
              <li>
                <a href="#faculty" className="hover:text-white transition-colors">
                  Director &amp; Faculty
                </a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-white transition-colors">
                  Student Achievements
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#admission" className="hover:text-white transition-colors">
                  Admission Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F3D06B]">
              Contact &amp; Social
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>{instituteConfig.contact.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={instituteConfig.contact.telHref}
                  className="hover:text-white transition-colors"
                >
                  {instituteConfig.contact.primaryPhone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={instituteConfig.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {instituteConfig.social.instagram.handle}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {year} {instituteConfig.identity.name}, Khagaul, Patna. All
            provisional details subject to owner confirmation.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-[#F3D06B] hover:border-[#D4AF37]/40 transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Future Admin Panel Preview</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
