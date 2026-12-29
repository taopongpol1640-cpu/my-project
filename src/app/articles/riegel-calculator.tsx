"use client";

import { useState } from "react";

// สูตร Riegel: T2 = T1 × (D2 / D1)^1.06
const EXPONENT = 1.06;

const distances = [
  { label: "5K", km: 5 },
  { label: "10K", km: 10 },
  { label: "ฮาล์ฟมาราธอน (21.1K)", km: 21.0975 },
  { label: "มาราธอน (42.2K)", km: 42.195 },
];

function formatTime(totalSeconds: number) {
  const s = Math.round(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

function formatPace(secondsPerKm: number) {
  const s = Math.round(secondsPerKm);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function NumberField({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  max: number;
}) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-400">
      {label}
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-lg font-semibold text-zinc-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:ring-orange-900"
      />
    </label>
  );
}

export function RiegelCalculator() {
  const [from, setFrom] = useState(0);
  const [h, setH] = useState("0");
  const [m, setM] = useState("30");
  const [s, setS] = useState("0");

  const seconds =
    (Number(h) || 0) * 3600 + (Number(m) || 0) * 60 + (Number(s) || 0);
  const source = distances[from];
  const valid = seconds > 0;

  return (
    <div className="mt-8 rounded-3xl border-2 border-orange-200 bg-orange-50/60 p-6 dark:border-orange-900 dark:bg-orange-950/30">
      <h3 className="text-xl font-bold">เครื่องคำนวณเวลาด้วยสูตร Riegel</h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        ใส่ระยะและเวลาที่เคยวิ่งได้จริง แล้วดูเวลาคาดการณ์ของระยะอื่น
      </p>

      <label className="mt-5 flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-400">
        ระยะที่เคยวิ่ง
        <select
          value={from}
          onChange={(e) => setFrom(Number(e.target.value))}
          className="rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-lg font-semibold text-zinc-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:ring-orange-900"
        >
          {distances.map((d, i) => (
            <option key={d.label} value={i}>
              {d.label}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4 flex gap-3">
        <NumberField label="ชั่วโมง" value={h} onChange={setH} max={9} />
        <NumberField label="นาที" value={m} onChange={setM} max={59} />
        <NumberField label="วินาที" value={s} onChange={setS} max={59} />
      </div>

      {valid ? (
        <>
          <p className="mt-5 text-sm text-zinc-600 dark:text-zinc-400">
            เพซ {source.label}: <b>{formatPace(seconds / source.km)}</b> นาที/กม.
          </p>
          <ul className="mt-3 flex flex-col gap-2">
            {distances
              .filter((_, i) => i !== from)
              .map((d) => {
                const t = seconds * Math.pow(d.km / source.km, EXPONENT);
                return (
                  <li
                    key={d.label}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 dark:bg-zinc-900"
                  >
                    <span className="font-semibold">{d.label}</span>
                    <span className="text-right">
                      <span className="block text-xl font-bold text-orange-600">
                        {formatTime(t)}
                      </span>
                      <span className="block whitespace-nowrap text-xs text-zinc-500">
                        เพซ {formatPace(t / d.km)} นาที/กม.
                      </span>
                    </span>
                  </li>
                );
              })}
          </ul>
        </>
      ) : (
        <p className="mt-5 text-sm text-zinc-500">ใส่เวลาให้มากกว่า 0 ก่อนนะครับ</p>
      )}
    </div>
  );
}
