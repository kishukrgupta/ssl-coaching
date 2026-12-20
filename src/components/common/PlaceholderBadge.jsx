import { Info } from 'lucide-react';

export function PlaceholderBadge({ text = 'Pending Owner Confirmation', dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-medium border ${
        dark
          ? 'bg-amber-400/10 text-[#F3D06B] border-[#D4AF37]/35'
          : 'bg-amber-50 text-amber-800 border-amber-200'
      }`}
    >
      <Info className="w-3 h-3 shrink-0" />
      <span>{text}</span>
    </span>
  );
}
