import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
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
    if (!form.studentName.trim()) nextErrors.studentName = 'Please enter student name.';
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.studentClass.trim()) nextErrors.studentClass = 'Please select a class or batch.';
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
      // Ignore storage quota errors in private browsing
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

    const lines = [`Hello ${instituteConfig.identity.name}, I would like to enquire for admission.`];
    if (form.studentName.trim()) lines.push(`Student Name: ${form.studentName.trim()}`);
    if (form.parentName.trim()) lines.push(`Parent/Guardian: ${form.parentName.trim()}`);
    if (form.phone.trim()) lines.push(`Mobile: ${form.phone.trim()}`);
    if (form.studentClass.trim()) lines.push(`Class/Batch: ${form.studentClass.trim()}`);
    if (form.board.trim()) lines.push(`Board: ${form.board.trim()}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);

    return `https://wa.me/${instituteConfig.whatsapp.number}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section id="admission" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Guidance */}
          <div className="lg:col-span-5 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Admissions & Enquiry"
              title="Request a Callback or Batch Details"
              subtitle="Submit student details below. In this demo, enquiries are saved locally and can be viewed in the Future Admin Panel preview."
            />

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#0A1628]">
                What happens after you enquire?
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>1. The institute office reviews the student&apos;s class &amp; board.</li>
                <li>2. You receive batch timings, subject schedule &amp; fee details.</li>
                <li>3. Parents and students can visit Moti Chowk, Khagaul for counselling.</li>
              </ul>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Demo Notice:</strong> Enquiries submitted here are stored
                in your browser&apos;s localStorage for demonstration. Connect a
                backend API or Google Sheets webhook when going live.
              </span>
            </div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A1628]">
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
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0A1628] text-white cursor-pointer"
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
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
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
                        className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#D4AF37]/30"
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
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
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
                        className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#D4AF37]/30"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#D4AF37]/30"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="board"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Board
                      </label>
                      <select
                        id="board"
                        value={form.board}
                        onChange={(e) => setForm({ ...form, board: e.target.value })}
                        className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#D4AF37]/30"
                      >
                        <option value="CBSE">CBSE</option>
                        <option value="BSEB (Bihar Board)">BSEB (Bihar Board)</option>
                        <option value="ICSE">ICSE</option>
                        <option value="Other / Competitive">Other / Competitive</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="studentClass"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Class / Course *
                    </label>
                    <select
                      id="studentClass"
                      value={form.studentClass}
                      onChange={(e) =>
                        setForm({ ...form, studentClass: e.target.value })
                      }
                      className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#D4AF37]/30"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Message / Preferred Batch Time
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Any questions regarding subjects, timings, or demo classes..."
                      className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#D4AF37]/30"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#0A1628] text-white hover:bg-[#162D50] shadow-md transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-[#F3D06B]" />
                      <span>Submit Enquiry</span>
                    </button>

                    {instituteConfig.whatsapp.enabled && (
                      <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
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
        </div>
      </div>
    </section>
  );
}
