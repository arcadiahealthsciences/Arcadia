import { siteData } from "@/data/siteData";

export default function OverviewStrip() {
  return (
    <section className="border-b border-slate-200/80 bg-[#fafaf8]">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/70 lg:grid-cols-4 lg:divide-y-0">
          {siteData.overviewMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="px-4 py-7 sm:px-6 lg:py-8"
            >
              <span className="font-serif-editorial text-3xl font-semibold text-[#121417] sm:text-4xl">
                {metric.value}
              </span>
              <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#525866]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
