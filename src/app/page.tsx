import Link from "next/link";
import { articles, formatThaiDate } from "./articles/data";
import { channel, clips, latestVideos, topics } from "./channel";
import { gear } from "./gear/data";
import { GearCard } from "./gear/gear-card";
import { TikTokEmbed, YouTubeEmbed } from "./video-embed";

export default function Home() {
  const socials = channel.socials.filter((s) => s.href);

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-24 sm:py-32">
          <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
            ช่องการวิ่ง
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
            {channel.name}
          </h1>
          <p className="text-xl sm:text-2xl">{channel.tagline}</p>
          <p className="max-w-2xl text-lg text-white/90">{channel.intro}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={clips.length > 0 ? "#clips" : "#topics"}
              className="rounded-full bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
            >
              {clips.length > 0 ? "ดูคลิปยอดนิยม" : "ดูเนื้อหาในช่อง"}
            </a>
            <a
              href="#follow"
              className="rounded-full border-2 border-white px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              ติดตามช่อง
            </a>
          </div>
        </div>
      </section>

      {/* Latest videos */}
      {latestVideos.length > 0 && (
        <section id="latest" className="mx-auto w-full max-w-5xl px-6 pt-20">
          <h2 className="text-3xl font-bold">คลิปล่าสุด</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            กดเล่นดูได้ที่นี่เลย
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            {latestVideos.map((v) => (
              <div key={v.id} className="w-full max-w-[320px]">
                <div className="aspect-[9/16] overflow-hidden rounded-2xl">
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

      {/* Popular clips */}
      {clips.length > 0 && (
        <section id="clips" className="mx-auto w-full max-w-5xl px-6 pt-20">
          <h2 className="text-3xl font-bold">คลิปยอดนิยม</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            คลิปที่คนดูชอบที่สุด เริ่มดูจากตรงนี้ได้เลย
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clips.map((c) => (
              <a
                key={c.href}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 transition hover:border-orange-400 hover:shadow-md dark:border-zinc-800"
              >
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-orange-500 to-amber-400">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl text-orange-600 transition group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" /></svg>
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="self-start rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                    {c.platform}
                  </span>
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  {c.views && (
                    <p className="text-sm text-zinc-500">{c.views}</p>
                  )}
                  <span className="mt-auto pt-2 font-semibold text-orange-600">
                    ดูคลิป →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Gear */}
      {gear.length > 0 && (
        <section id="gear" className="mx-auto w-full max-w-5xl px-6 pt-20">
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
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gear.slice(0, 3).map((item) => (
              <GearCard key={item.name} item={item} />
            ))}
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            บางลิงก์เป็นลิงก์ affiliate ช่องจะได้ค่าคอมมิชชันเล็กน้อยโดยคุณจ่ายราคาเท่าเดิม
          </p>
        </section>
      )}

      {/* Topics */}
      <section id="topics" className="mx-auto w-full max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold">ในช่องมีอะไรบ้าง</h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          คลิปสั้นเข้าใจง่าย ดูจบแล้วออกไปวิ่งได้เลย
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {topics.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border border-zinc-200 p-6 transition hover:border-orange-400 hover:shadow-md dark:border-zinc-800"
            >
              <div className="text-3xl" aria-hidden>
                {t.emoji}
              </div>
              <h3 className="mt-3 text-xl font-semibold">{t.title}</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Articles */}
      {articles.length > 0 && (
        <section id="articles" className="mx-auto w-full max-w-5xl px-6 pb-20">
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
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[...articles]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 4)
              .map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="rounded-2xl border border-zinc-200 p-6 transition hover:border-orange-400 hover:shadow-md dark:border-zinc-800"
                >
                  <p className="text-sm text-zinc-500">
                    {formatThaiDate(a.date)} · อ่าน {a.readMinutes} นาที
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-zinc-600 dark:text-zinc-400">
                    {a.description}
                  </p>
                </Link>
              ))}
          </div>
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
