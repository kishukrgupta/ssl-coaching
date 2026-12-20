import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { PlaceholderBadge } from '../common/PlaceholderBadge';
import { instituteConfig } from '../../config/instituteConfig';

export function ContactMapSection() {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit & Contact"
          title="Locate S.S.L Coaching in Khagaul"
          subtitle="Conveniently situated near Kunal Medical on J.N.L. Road, Moti Chowk, Khagaul, Patna."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0A1628] text-white p-7 sm:p-8 flex flex-col justify-between border border-[#D4AF37]/30 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-white">
                  Institute Contact
                </h3>
                <PlaceholderBadge text="Provisional Details" dark />
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#F3D06B]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Address
                    </p>
                    <p className="text-sm text-slate-100 mt-1 leading-relaxed">
                      {instituteConfig.contact.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#F3D06B]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Phone / Admission Helpline
                    </p>
                    <a
                      href={instituteConfig.contact.telHref}
                      className="inline-block text-base font-semibold text-[#F3D06B] hover:underline mt-1"
                    >
                      {instituteConfig.contact.primaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#F3D06B]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Office Hours
                    </p>
                    <p className="text-sm text-slate-200 mt-1">
                      {instituteConfig.contact.officeHoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href={instituteConfig.contact.telHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0A1628]"
              >
                <Phone className="w-4 h-4" />
                <span>Call Institute</span>
              </a>
              <a
                href={instituteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/10 text-white border border-white/20 hover:bg-white/15"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm min-h-[340px]">
            <iframe
              title="S.S.L Coaching Khagaul Patna Location Map"
              src={instituteConfig.maps.embedUrl}
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
