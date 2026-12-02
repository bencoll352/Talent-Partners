import { FAQ_ITEMS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function FaqSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="faq"
      ref={ref}
      className="py-20 sm:py-24 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
            <span className="eyebrow-label text-[#007A80]">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.code}
              className="p-6 sm:p-7 bg-white border border-[#E2E8F0] hover:border-[#009DA5] transition-colors rounded-[2px]"
            >
              <div className="flex items-start gap-4">
                <span className="text-[11px] font-mono font-semibold text-[#007A80] pt-1 shrink-0">
                  {item.code}
                </span>
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-lg text-[#062B49]">
                    {item.question}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
