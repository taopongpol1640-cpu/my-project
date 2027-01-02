import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { channel, pageOpenGraph } from "../channel";
import { gear } from "../gear/data";

const title = `ติดต่องานรีวิว | ${channel.name}`;
const description = `ร่วมงานกับ ${channel.name} รับรีวิวคลิปสั้นสินค้ากีฬาวิ่งและอุปกรณ์กีฬา ติดต่อทาง LINE`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph(title, description, "/contact"),
};

const services = [
  {
    title: "รีวิวคลิปสั้น",
    body: "คลิปแนวตั้งสำหรับ TikTok, Facebook Reels, YouTube Shorts และ Instagram Reels",
  },
  {
    title: "สินค้ากีฬาวิ่ง",
    body: "รองเท้า นาฬิกา เสื้อผ้า และอุปกรณ์ที่ใช้ในการวิ่งจริง",
  },
  {
    title: "สินค้าเกี่ยวกับกีฬา",
    body: "อุปกรณ์ออกกำลังกายและของใช้ที่เกี่ยวข้องกับการเล่นกีฬา",
  },
];

export default function ContactPage() {
  const withLinks = channel.socials.filter((s) => s.href);
  const showFollowers = withLinks.some((s) => s.followers);

  return (
    <main className="flex flex-1 flex-col">
      <section className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <Link href="/" className="text-sm font-semibold text-white/90 hover:underline">
            ← กลับหน้าแรก
          </Link>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
            ร่วมงานกับ {channel.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            รับงานรีวิวคลิปสั้น สินค้ากีฬาวิ่ง และสินค้าที่เกี่ยวกับการเล่นกีฬา
            เล่าแบบเป็นกันเองจากการใช้งานจริง
          </p>
          <a
            href={channel.line.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
          >
            ทักไลน์คุยงาน
          </a>
        </div>
      </section>

      {/* Audience */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-16">
        <h2 className="text-3xl font-bold">ช่องทางของช่อง</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {withLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-zinc-200 p-5 text-center transition hover:border-orange-400 hover:shadow-md dark:border-zinc-800"
            >
              <p className="font-semibold">{s.label}</p>
              {showFollowers && (
                <p className="mt-2 text-2xl font-bold text-orange-600">
                  {s.followers || "–"}
                </p>
              )}
              {showFollowers && <p className="text-xs text-zinc-500">ผู้ติดตาม</p>}
            </a>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-16">
        <h2 className="text-3xl font-bold">รับงานแบบไหน</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800"
            >
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">{s.body}</p>
            </div>
          ))}
        </div>
        {gear.length > 0 && (
          <p className="mt-6 text-zinc-600 dark:text-zinc-400">
            ดูตัวอย่างงานรีวิวได้ที่หน้า{" "}
            <Link href="/gear" className="font-semibold text-orange-600 hover:underline">
              ของที่ใช้จริง
            </Link>
          </p>
        )}
      </section>

      {/* Contact */}
      <section className="mx-auto w-full max-w-5xl px-6 py-16">
        <div className="flex flex-col items-center gap-8 rounded-3xl bg-zinc-100 p-8 text-center sm:flex-row sm:text-left dark:bg-zinc-900">
          <Image
            src={channel.line.qr}
            alt={`QR code เพิ่มเพื่อน LINE ${channel.line.id}`}
            width={200}
            height={200}
            className="rounded-xl bg-white p-2"
          />
          <div>
            <h2 className="text-2xl font-bold">ติดต่องาน</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              สแกน QR หรือกดปุ่มด้านล่างเพื่อเพิ่มเพื่อนใน LINE แจ้งชื่อแบรนด์และสินค้าที่อยากให้รีวิวได้เลย
            </p>
            <p className="mt-4 text-lg">
              LINE ID: <span className="font-bold">{channel.line.id}</span>
            </p>
            <a
              href={channel.line.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-[#06C755] px-6 py-3 font-semibold text-white transition hover:brightness-95"
            >
              เพิ่มเพื่อนใน LINE
            </a>
            <p className="mt-4 text-sm text-zinc-500">
              หรือทักมาทางโซเชียลของช่องได้ทุกช่องทาง
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
