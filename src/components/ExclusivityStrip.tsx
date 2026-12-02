import { ArrowRight, ShieldCheck } from 'lucide-react';

interface ExclusivityStripProps {
  onCheckAvailability: () => void;
}

export function ExclusivityStrip({ onCheckAvailability }: ExclusivityStripProps) {
  return (
    <section className="bg-[#041D32] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-11 h-11 bg-[#062B49] border border-white/15 flex items-center justify-center shrink-0 rounded-[2px]">
              <ShieldCheck
                className="w-5 h-5 text-[#38C6CE]"
                aria-hidden="true"
              />
            </div>
            <div>
              <span className="eyebrow-label text-[#38C6CE] block mb-1.5">
                PRINCIPLE 01 — SECTOR EXCLUSIVITY
              </span>
              <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-snug">
                One Partner Per Modular Platform. Conflict-Free Off-Limits.
              </h2>
              <p className="text-sm text-[#CBD5E1] mt-1.5 leading-relaxed">
                Every retained mandate is backed by strict competitor mapping
                and mutual off-limits protection—ensuring we never recruit from
                your active leadership bench while scaling your factory or
                project delivery teams.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckAvailability}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer shrink-0"
          >
            <span>Check Mandate Availability</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
