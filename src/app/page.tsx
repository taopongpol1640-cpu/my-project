import { channel, topics } from "./channel";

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
              href="#topics"
              className="rounded-full bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
            >
              ดูเนื้อหาในช่อง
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
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-zinc-500">
        © {channel.name}
      </footer>
    </main>
  );
}
