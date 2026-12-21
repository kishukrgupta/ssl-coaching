import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  MessageCircle,
  MapPin,
  Phone,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

const STORAGE_KEY = 'ssl_coaching_enquiries_v1';

const initialForm = {
  studentName: '',
  parentName: '',
  phone: '',
  studentClass: 'Class 10 — Board Target Batch',
  board: 'CBSE',
  message: '',
};

export function AdmissionFormSection({ preselectedCourse }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedCourse) {
      setForm((prev) => ({ ...prev, studentClass: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const validate = () => {
    const nextErrors = {};
    if (!form.studentName.trim())
      nextErrors.studentName = 'Please enter student name.';
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.studentClass.trim())
      nextErrors.studentClass = 'Please select a class or batch.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const record = {
      id: `ENQ-${Date.now()}`,
      ...form,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(true);
    setForm(initialForm);
  };

  const buildWhatsAppLink = () => {
    const hasTypedDetails =
      form.studentName.trim() ||
      form.parentName.trim() ||
      form.phone.trim() ||
      form.message.trim();

    if (!hasTypedDetails) {
      return `https://wa.me/${instituteConfig.whatsapp.number}?text=${encodeURIComponent(
        instituteConfig.whatsapp.defaultMessage
      )}`;
    }

    const lines = [
      `Hello ${instituteConfig.identity.name}, I would like to enquire for admission.`,
    ];
    if (form.studentName.trim())
      lines.push(`Student Name: ${form.studentName.trim()}`);
    if (form.parentName.trim())
      lines.push(`Parent/Guardian: ${form.parentName.trim()}`);
    if (form.phone.trim()) lines.push(`Mobile: ${form.phone.trim()}`);
    if (form.studentClass.trim())
      lines.push(`Class/Batch: ${form.studentClass.trim()}`);
    if (form.board.trim()) lines.push(`Board: ${form.board.trim()}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);

    return `https://wa.me/${instituteConfig.whatsapp.number}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section
      id="admission"
      className="py-20 sm:py-24 bg-[#0F2239] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: White Elevated Form Card with Golden Amber Top Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.32 }}
            className="lg:col-span-6 rounded-[28px_28px_28px_0] bg-white text-[#0F2239] overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Golden Amber Top Header Bar */}
            <div className="bg-[#FDA31B] px-6 sm:px-8 py-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F2239]/80">
                Admissions &amp; Enquiry
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2239] mt-0.5">
                Enquire for Admission
              </h2>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#116E63] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F2239]">
                    Enquiry Recorded
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you! Your enquiry has been saved to the local queue.
                    You can inspect it anytime using the{' '}
                    <strong>Future Admin Panel Preview</strong> in the footer.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-[20px_20px_20px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Student Name *
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        value={form.studentName}
                        onChange={(e) =>
                          setForm({ ...form, studentName: e.target.value })
                        }
                        placeholder="Enter student full name"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#116E63] focus:ring-2 focus:ring-[#116E63]/20"
                      />
                      {errors.studentName && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Parent / Guardian Name
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        value={form.parentName}
                        onChange={(e) =>
                          setForm({ ...form, parentName: e.target.value })
                        }
                        placeholder="Optional"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#116E63] focus:ring-2 focus:ring-[#116E63]/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="e.g. 9876543210"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#116E63] focus:ring-2 focus:ring-[#116E63]/20"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="board"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Board
                      </label>
                      <select
                        id="board"
                        value={form.board}
                        onChange={(e) =>
                          setForm({ ...form, board: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#116E63] focus:ring-2 focus:ring-[#116E63]/20"
                      >
                        <option value="CBSE">CBSE</option>
                        <option value="BSEB (Bihar Board)">
                          BSEB (Bihar Board)
                        </option>
                        <option value="ICSE">ICSE</option>
                        <option value="Other / Competitive">
                          Other / Competitive
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="studentClass"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Class / Course *
                    </label>
                    <select
                      id="studentClass"
                      value={form.studentClass}
                      onChange={(e) =>
                        setForm({ ...form, studentClass: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F9FA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#116E63] focus:ring-2 focus:ring-[#116E63]/20"
                    >
                      <option value="Foundation Batch (Class 6, 7 & 8)">
                        Foundation Batch (Class 6, 7 &amp; 8)
                      </option>
                      <option value="Class 9 — Pre-Board Excellence">
                        Class 9 — Pre-Board Excellence
                      </option>
                      <option value="Class 10 — Board Target Batch">
                        Class 10 — Board Target Batch
                      </option>
                      <option value="Class 11 & 12 — Senior Secondary">
                        Class 11 &amp; 12 — Senior Secondary
                      </option>
                    </select>
                    {errors.studentClass && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.studentClass}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Message / Preferred Batch Time
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Any questions regarding subjects, timings, or demo classes..."
                      className="w-full rounded-xl bg-[#F8F9FA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#116E63] focus:ring-2 focus:ring-[#116E63]/20"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-[20px_20px_20px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] shadow-md transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Enquiry</span>
                    </button>

                    {instituteConfig.whatsapp.enabled && (
                      <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-[20px_20px_20px_0] text-sm font-bold bg-[#116E63] text-white hover:bg-[#0d5950] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right Column: Contact Info + Google Map */}
          <div id="contact" className="lg:col-span-6 flex flex-col gap-6">
            {/* Contact Details Card */}
            <div className="rounded-[28px_28px_28px_0] bg-white/8 border border-white/15 p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDA31B]">
                  Visit &amp; Contact
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  Locate {instituteConfig.identity.name}
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#116E63] text-[#FDA31B] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
                      Address
                    </p>
                    <p className="text-xs sm:text-sm text-white mt-0.5 leading-relaxed">
                      {instituteConfig.contact.address.full}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#116E63] text-[#FDA31B] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
                        Admission Helpline
                      </p>
                      <a
                        href={instituteConfig.contact.telHref}
                        className="inline-block text-sm sm:text-base font-bold text-[#FDA31B] hover:underline mt-0.5"
                      >
                        {instituteConfig.contact.primaryPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#116E63] text-[#FDA31B] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
                        Office Hours
                      </p>
                      <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                        {instituteConfig.contact.officeHoursPlaceholder}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={instituteConfig.contact.telHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[18px_18px_18px_0] text-sm font-bold bg-[#FDA31B] text-[#0F2239] hover:bg-[#e8900c] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Institute</span>
                </a>
                <a
                  href={instituteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[18px_18px_18px_0] text-sm font-semibold bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="flex-1 rounded-[28px_28px_28px_0] overflow-hidden border border-white/15 bg-white shadow-xl min-h-[280px]">
              <iframe
                title="S.S.L Coaching Khagaul Patna Location Map"
                src={instituteConfig.maps.embedUrl}
                className="w-full h-full min-h-[280px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
