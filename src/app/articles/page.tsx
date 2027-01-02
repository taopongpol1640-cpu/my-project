import type { Metadata } from "next";
import Link from "next/link";
import { channel, pageOpenGraph } from "../channel";
import { articles, formatThaiDate } from "./data";

const title = `บทความทิปวิ่ง | ${channel.name}`;
const description = "รวมบทความทิปการวิ่ง เทคนิคการซ้อม และเรื่องเล่าจากช่อง " + channel.name;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/articles" },
  openGraph: pageOpenGraph(title, description, "/articles"),
};

export default function ArticlesPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link href="/" className="text-sm font-semibold text-orange-600 hover:underline">
        ← กลับหน้าแรก
      </Link>
      <h1 className="mt-6 text-4xl font-bold">บทความทิปวิ่ง</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        เนื้อหาจากคลิป เขียนเป็นบทความให้อ่านย้อนหลังได้สบาย ๆ
      </p>
      <ul className="mt-10 flex flex-col gap-6">
        {sorted.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/articles/${a.slug}`}
              className="block rounded-2xl border border-zinc-200 p-6 transition hover:border-orange-400 hover:shadow-md dark:border-zinc-800"
            >
              <p className="text-sm text-zinc-500">
                {formatThaiDate(a.date)} · อ่าน {a.readMinutes} นาที
              </p>
              <h2 className="mt-2 text-xl font-semibold">{a.title}</h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">{a.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
