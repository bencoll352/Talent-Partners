import { ArrowRight, Lock } from 'lucide-react';

interface PreFooterCtaProps {
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

export function PreFooterCta({
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: PreFooterCtaProps) {
  return (
    <section className="py-16 sm:py-20 bg-[#009DA5] text-white border-t border-[#007A80]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="eyebrow-label text-white/90 block">
          GET READY : GET SET
        </span>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-white leading-tight">
          The right modular leader transforms what your factory can deliver.
        </h2>
        <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed">
          Commission a confidential retained search or speak directly with our
          Offsite &amp; MMC Practice Partners on upcoming facility scale-ups.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenClientBrief}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#062B49] hover:bg-[#041D32] text-white text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer"
          >
            <span>Commission a Search</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCandidateDrawer}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-white hover:bg-[#F8F9FA] text-[#062B49] text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Join Talent Network</span>
          </button>
        </div>
      </div>
    </section>
  );
}
