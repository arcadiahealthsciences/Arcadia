import { siteData } from "@/data/siteData";

export default function WhatsAppFloat() {
  return (
    <a
      href={siteData.brand.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Arcadia Castle"
      className="group fixed right-4 bottom-20 z-40 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1b6b40] p-3.5 text-white shadow-[0_14px_30px_-8px_rgba(27,107,64,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e06b2b] sm:px-4 sm:py-3 lg:right-7 lg:bottom-7"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 fill-current"
      >
        <path d="M16.003 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 29.02l6.79-1.78a12.74 12.74 0 0 0 6.113 1.56h.005c7.058 0 12.797-5.74 12.797-12.8 0-3.418-1.33-6.632-3.748-9.05A12.715 12.715 0 0 0 16.003 3.2Zm0 23.437h-.004a10.6 10.6 0 0 1-5.407-1.482l-.388-.23-4.028 1.057 1.075-3.927-.252-.402a10.59 10.59 0 0 1-1.624-5.653c0-5.864 4.77-10.635 10.635-10.635 2.84 0 5.51 1.107 7.518 3.117a10.566 10.566 0 0 1 3.112 7.522c0 5.865-4.77 10.633-10.637 10.633Zm5.833-7.967c-.32-.16-1.893-.934-2.186-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-1.013 1.254-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.573-1.588-.951-.848-1.593-1.896-1.78-2.216-.187-.32-.02-.493.14-.652.144-.144.32-.374.48-.56.16-.187.213-.32.32-.534.107-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.613-.011c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.667 0 1.574 1.147 3.094 1.307 3.307.16.214 2.256 3.445 5.465 4.83.763.33 1.359.527 1.823.675.766.244 1.464.21 2.015.127.615-.092 1.893-.774 2.16-1.52.266-.747.266-1.387.186-1.52-.08-.134-.293-.214-.613-.374Z" />
      </svg>
      <span className="hidden text-xs font-semibold sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
