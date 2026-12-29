"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Fancybox } from "@fancyapps/ui";
import { Expand } from "lucide-react";

interface GalleryItem {
  image: string;
  caption: string;
}

export default function GalleryLightbox({
  items,
  groupName,
}: {
  items: GalleryItem[];
  groupName: string;
}) {
  useEffect(() => {
    Fancybox.bind(`[data-fancybox='${groupName}']`, {});
    return () => {
      Fancybox.unbind(`[data-fancybox='${groupName}']`);
    };
  }, [groupName]);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {items.map((item, idx) => (
        <a
          key={idx}
          href={item.image}
          data-fancybox={groupName}
          data-caption={item.caption}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#f7f7f5]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={item.image}
              alt={item.caption}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#121417] shadow-sm transition-colors group-hover:bg-[#121417] group-hover:text-white">
              <Expand className="h-4 w-4" />
            </span>
          </div>
          <div className="border-t border-slate-200/70 bg-white px-4 py-3">
            <p className="text-xs font-medium text-[#121417]">{item.caption}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
