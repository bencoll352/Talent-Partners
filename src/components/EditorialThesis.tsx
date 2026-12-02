import { useScrollReveal } from '../hooks/useScrollReveal';

export function EditorialThesis() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          <div>
            <div className="h-[3px] w-12 bg-[#009DA5] mb-5" aria-hidden="true" />
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#062B49] leading-tight">
              Hiring is different when a factory line and crane date are on the
              line.
            </h2>
          </div>

          <div className="lg:col-span-2 space-y-4 text-base sm:text-lg text-[#334155] leading-relaxed">
            <p>
              In traditional construction, hiring mistakes are absorbed into
              slow site programmes and post-contract variations. In volumetric
              and panelised manufacturing, a single mis-appointed Operations
              Director, Head of DfMA, or Commercial Lead stalls weekly factory
              throughput, ties up working capital in incomplete modules, and
              disrupts crane installation schedules.
            </p>
            <p className="text-sm sm:text-base text-[#475569]">
              Talent Partners operates exclusively inside offsite construction
              and MMC—evaluating candidates on verified factory OEE, RIBA Stage
              3–4 design-freeze discipline, and BOPAS / NHBC Accepts delivery
              rather than keyword-matched CVs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
