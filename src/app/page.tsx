import Link from "next/link";
import { articles, formatThaiDate } from "./articles/data";
import { channel, latestVideos } from "./channel";
import { gear } from "./gear/data";
import { GearCard } from "./gear/gear-card";
import { TikTokEmbed, YouTubeEmbed } from "./video-embed";

const tools = [
  {
    emoji: "🧮",
    title: "คำนวณเพซฟรี",
    body: "ใส่เวลา 5K รู้เลยว่าวิ่ง 10K, 21K, 42K ได้เท่าไหร่",
    href: "/articles/riegel-pace-calculator#calculator",
  },
  {
    emoji: "📋",
    title: "ตารางซ้อม 21K",
    body: "แผน 12 สัปดาห์ สำหรับมือใหม่ที่วิ่ง 5K ได้แล้ว",
    href: "/articles/half-marathon-training-plan",
  },
];

export default function Home() {
  const socials = channel.socials.filter((s) => s.href);

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-6 pb-14 pt-16 sm:pb-20 sm:pt-24">
          <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
            ทหารเรือที่ชอบวิ่ง 🏃
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
            {channel.name}
          </h1>
          <p className="max-w-2xl text-lg text-white/95 sm:text-xl">
            {channel.intro}
          </p>

          {/* เครื่องมือฟรี: สิ่งที่ไบโอทุกช่องทางพูดถึง */}
          <div className="mt-2 grid w-full gap-3 sm:grid-cols-2">
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group flex items-center gap-4 rounded-2xl bg-white p-5 text-zinc-900 shadow-lg shadow-orange-900/10 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-3xl" aria-hidden>
                  {t.emoji}
                </span>
                <span className="flex-1">
                  <span className="block text-lg font-bold">{t.title}</span>
                  <span className="block text-sm text-zinc-600">{t.body}</span>
                </span>
                <span className="text-2xl font-bold text-orange-500 transition group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>

          <a
            href="#follow"
            className="rounded-full border-2 border-white px-6 py-2.5 font-semibold transition hover:bg-white/10"
          >
            ติดตามช่อง
          </a>
        </div>
      </section>

      {/* Articles */}
      {articles.length > 0 && (
        <section id="articles" className="mx-auto w-full max-w-5xl px-6 pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">บทความทิปวิ่ง</h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                อ่านสรุปจากคลิปแบบละเอียด
              </p>
            </div>
            <Link href="/articles" className="shrink-0 font-semibold text-orange-600 hover:underline">
              ทั้งหมด →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[...articles]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 4)
              .map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="rounded-2xl border border-zinc-200 p-5 transition hover:border-orange-400 hover:shadow-md dark:border-zinc-800"
                >
                  <p className="text-sm text-zinc-500">
                    {formatThaiDate(a.date)} · อ่าน {a.readMinutes} นาที
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-zinc-600 dark:text-zinc-400">
                    {a.description}
                  </p>
                </Link>
              ))}
          </div>
        </section>
      )}

      {/* Latest videos */}
      {latestVideos.length > 0 && (
        <section id="latest" className="mx-auto w-full max-w-5xl pt-16">
          <div className="px-6">
            <h2 className="text-3xl font-bold">คลิปล่าสุด</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              กดเล่นดูได้ที่นี่เลย ปัดดูคลิปถัดไปได้
            </p>
          </div>
          <div className="mt-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2">
            {latestVideos.map((v) => (
              <div key={v.id} className="w-[72%] max-w-[280px] shrink-0 snap-start">
                <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-900">
                  {v.platform === "TikTok" ? (
                    <TikTokEmbed id={v.id} title={v.title} />
                  ) : (
                    <YouTubeEmbed id={v.id} title={v.title} />
                  )}
                </div>
                <h3 className="mt-3 font-semibold">{v.title}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gear */}
      {gear.length > 0 && (
        <section id="gear" className="mx-auto w-full max-w-5xl px-6 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">ของที่ใช้จริง</h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                อุปกรณ์วิ่งที่รีวิวในช่อง
              </p>
            </div>
            <Link href="/gear" className="shrink-0 font-semibold text-orange-600 hover:underline">
              ทั้งหมด →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {gear.slice(0, 3).map((item) => (
              <GearCard key={item.name} item={item} />
            ))}
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            บางลิงก์เป็นลิงก์ affiliate ช่องจะได้ค่าคอมมิชชันเล็กน้อยโดยคุณจ่ายราคาเท่าเดิม
          </p>
        </section>
      )}

      {/* Follow */}
      <section id="follow" className="bg-zinc-100 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-20 text-center">
          <h2 className="text-3xl font-bold">มาวิ่งไปด้วยกัน</h2>
          <p className="max-w-xl text-zinc-600 dark:text-zinc-400">
            ติดตามคลิปใหม่ได้ทุกช่องทาง แล้วมาแชร์การวิ่งของคุณกัน
          </p>
          {socials.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
                >
                  {s.label}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500">เร็ว ๆ นี้</p>
          )}
          <p className="pt-4 text-zinc-600 dark:text-zinc-400">
            แบรนด์ที่อยากร่วมงาน{" "}
            <Link href="/contact" className="font-semibold text-orange-600 hover:underline">
              ติดต่องานรีวิวได้ที่นี่ →
            </Link>
          </p>
        </div>
      </section>

      <footer className="flex flex-col items-center gap-3 py-8 text-sm text-zinc-500">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold">
          <Link href="/articles" className="hover:text-orange-600">บทความ</Link>
          <Link href="/gear" className="hover:text-orange-600">ของที่ใช้จริง</Link>
          <Link href="/contact" className="hover:text-orange-600">ติดต่องานรีวิว</Link>
        </nav>
        <p>© {channel.name}</p>
      </footer>
    </main>
  );
}
