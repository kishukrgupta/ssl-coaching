import { useState, useEffect } from 'react';
import { X, Trash2, Database, Settings, CheckCircle2 } from 'lucide-react';
import { instituteConfig } from '../../config/instituteConfig';

const STORAGE_KEY = 'ssl_coaching_enquiries_v1';

export default function AdminPreviewModal({ isOpen, onClose }) {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      setEnquiries(saved);
    } catch {
      setEnquiries([]);
    }
  }, [isOpen]);

  const clearEnquiries = () => {
    localStorage.removeItem(STORAGE_KEY);
    setEnquiries([]);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl w-full max-h-[88vh] rounded-2xl bg-white overflow-hidden shadow-2xl border border-[#D4AF37]/40 flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#0A1628] text-white flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#F3D06B] font-semibold">
              Phase 2 Architecture Ready
            </p>
            <h3 className="font-display text-xl font-bold">
              Admin Panel Preview — {instituteConfig.identity.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin preview"
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Central Config Status */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A1628] mb-2">
              <Settings className="w-4 h-4 text-[#D4AF37]" />
              <span>Central Configuration Status (`src/config/instituteConfig.js`)</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-600">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Director: <strong>{instituteConfig.identity.director.name}</strong>
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Phone: <strong>{instituteConfig.contact.primaryPhone}</strong>
              </p>
              <p>
                WhatsApp Verified:{' '}
                <strong className="text-amber-700">
                  {instituteConfig.whatsapp.isVerified ? 'Yes' : 'Pending Owner'}
                </strong>
              </p>
              <p>
                Demo Mode:{' '}
                <strong>
                  {instituteConfig.isProvisionalDemo ? 'Provisional Active' : 'Live'}
                </strong>
              </p>
            </div>
          </div>

          {/* Captured Enquiries */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h4 className="flex items-center gap-2 text-sm font-bold text-[#0A1628]">
                <Database className="w-4 h-4 text-[#D4AF37]" />
                <span>Captured Admission Enquiries ({enquiries.length})</span>
              </h4>
              {enquiries.length > 0 && (
                <button
                  type="button"
                  onClick={clearEnquiries}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Demo Data</span>
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                No enquiries submitted in this browser yet. Submit the Admission
                Enquiry Form to test live capture.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-xl border border-slate-200 p-4 bg-white text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#0A1628]">
                        {enq.studentName}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-[#0A1628]/5 text-[#0F213E] font-medium">
                        {enq.board}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Class: <strong>{enq.studentClass}</strong> • Phone:{' '}
                      <strong>{enq.phone}</strong>
                    </p>
                    {enq.message && (
                      <p className="text-xs text-slate-500 mt-1.5 italic">
                        &ldquo;{enq.message}&rdquo;
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
