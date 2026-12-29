"use client";

import { useState } from "react";

// ตัวเล่นวิดีโอแบบโหลดทีหลัง: แสดงภาพปกก่อน กดแล้วค่อยโหลดตัวเล่นจริง
// ทำให้หน้าเว็บโหลดเร็วแม้จะมีหลายคลิป
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`เล่นคลิป ${title}`}
      className="group relative h-full w-full bg-black"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
      />
      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl text-orange-600 shadow-lg transition group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" /></svg>
      </span>
    </button>
  );
}

// ตัวเล่น TikTok แบบ iframe ทางการ (tiktok.com/player/v1) โหลดเมื่อเลื่อนมาใกล้เท่านั้น
export function TikTokEmbed({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      className="h-full w-full bg-black"
      src={`https://www.tiktok.com/player/v1/${id}?rel=0&description=0`}
      title={title}
      loading="lazy"
      allow="encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
    />
  );
}
