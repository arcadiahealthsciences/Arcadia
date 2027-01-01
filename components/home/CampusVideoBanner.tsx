export default function CampusVideoBanner() {
  return (
    <section
      aria-label="Arcadia Biodiversity Campus Banner"
      className="relative w-full overflow-x-clip bg-[#134e2e]"
    >
      {/* Fixed Parallax Scenic Background */}
      <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: "url('/img/campus-pool-garden.jpg')" }}
        />

        {/* Soft atmospheric gradient for crisp editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1210]/70 via-[#1c1210]/20 to-[#1c1210]/15" />

        {/* Top Organic Wave Mask (matches white Featured Gallery section above) */}
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-9 w-full sm:h-12 lg:h-16"
        >
          <path
            d="M0,0 L1440,0 L1440,34 C1220,66 1020,10 740,38 C460,64 240,12 0,42 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Bottom Organic Wave Mask (matches #f9f8f6 Testimonials section below) */}
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-9 w-full sm:h-12 lg:h-16"
        >
          <path
            d="M0,36 C260,6 480,62 760,34 C1040,6 1240,56 1440,26 L1440,72 L0,72 Z"
            fill="#f9f8f6"
          />
        </svg>

        {/* Centered Editorial Poster Strip near Bottom */}
        <div className="relative z-10 container mx-auto flex h-full items-end justify-center px-4 pb-14 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <div
            data-aos="fade-up"
            className="flex flex-col items-center gap-3 text-center lg:flex-row lg:gap-5"
          >
            <span className="hidden h-px w-12 bg-white/50 xl:block" />

            <span className="text-[11px] font-medium tracking-[0.22em] text-white/90 uppercase sm:text-xs">
              Arcadia Biodiversity Campus
            </span>

            <span className="hidden items-center gap-2 lg:flex">
              <span className="h-px w-8 bg-white/45" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#e06b2b]" />
              <span className="h-px w-8 bg-white/45" />
            </span>

            <h2 className="font-serif-editorial text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-[40px]">
              Where Care, Learning &amp;{" "}
              <span className="font-normal italic">Nature Unfold Gently</span>
            </h2>

            <span className="hidden h-px w-12 bg-white/50 xl:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
