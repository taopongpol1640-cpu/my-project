import Image from "next/image";
import type { GearItem } from "./data";

export function GearCard({ item }: { item: GearItem }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
      <div className="relative aspect-square bg-white">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 320px, 50vw"
          className="object-contain p-3 sm:p-4"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
        <span className="self-start rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
          {item.category}
        </span>
        <h3 className="font-semibold leading-snug sm:text-lg">{item.name}</h3>
        <p className="text-sm text-zinc-600 sm:text-base dark:text-zinc-400">{item.note}</p>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <a
            href={item.buyHref}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="rounded-full bg-orange-500 px-3 py-2.5 text-center text-sm font-semibold sm:px-5 sm:text-base text-white transition hover:bg-orange-600"
          >
            {item.buyLabel}
          </a>
          {item.reviewHref && (
            <a
              href={item.reviewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-orange-500 px-3 py-2 text-center text-sm font-semibold sm:px-5 sm:text-base text-orange-600 transition hover:bg-orange-50 dark:hover:bg-orange-950/40"
            >
              ดูคลิปรีวิว
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
