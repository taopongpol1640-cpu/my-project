import type { Metadata } from "next";
import Link from "next/link";
import { channel, pageOpenGraph } from "../channel";
import { gear } from "./data";
import { GearCard } from "./gear-card";

const title = `ของที่ใช้จริง | ${channel.name}`;
const description = `รวมอุปกรณ์วิ่งที่ ${channel.name} ใช้และรีวิว พร้อมลิงก์ซื้อและคลิปรีวิว`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gear" },
  openGraph: pageOpenGraph(title, description, "/gear"),
};

export default function GearPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <Link href="/" className="text-sm font-semibold text-orange-600 hover:underline">
        ← กลับหน้าแรก
      </Link>
      <h1 className="mt-6 text-4xl font-bold">ของที่ใช้จริง</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        อุปกรณ์วิ่งที่รีวิวในช่อง ดูคลิปรีวิวก่อนแล้วค่อยตัดสินใจ
      </p>
      <p className="mt-6 rounded-2xl bg-zinc-100 p-4 text-sm text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
        บางลิงก์ในหน้านี้เป็นลิงก์ affiliate ถ้าซื้อผ่านลิงก์ ช่องจะได้ค่าคอมมิชชันเล็กน้อย
        โดยคุณจ่ายราคาเท่าเดิม ขอบคุณที่ช่วยสนับสนุนช่องนะครับ 🧡
      </p>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {gear.map((item) => (
          <GearCard key={item.name} item={item} />
        ))}
      </div>
    </main>
  );
}
