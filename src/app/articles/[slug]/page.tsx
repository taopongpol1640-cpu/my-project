import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { channel, shareImage } from "../../channel";
import { articles, formatThaiDate, getArticle, type Block } from "../data";
import { RiegelCalculator } from "../riegel-calculator";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: `${a.title} | ${channel.name}`,
    description: a.description,
    openGraph: {
      title: a.title,
      description: a.description,
      type: "article",
      url: `/articles/${a.slug}`,
      publishedTime: a.date,
      siteName: channel.name,
      locale: "th_TH",
      images: [shareImage],
    },
    alternates: { canonical: `/articles/${a.slug}` },
  };
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-10 text-2xl font-bold">{block.text}</h2>;
    case "p":
      return <p className="mt-4 leading-8">{block.text}</p>;
    case "tip":
      return (
        <p className="mt-6 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-5 leading-8 dark:bg-orange-950/40">
          {block.text}
        </p>
      );
    case "calculator":
      return (
        <div id="calculator" className="scroll-mt-6">
          <RiegelCalculator />
        </div>
      );
    case "link":
      return block.href.startsWith("/") ? (
        <Link
          href={block.href}
          className="mt-6 flex items-center justify-between gap-3 rounded-2xl border-2 border-orange-200 p-4 font-semibold text-orange-700 transition hover:border-orange-400 hover:bg-orange-50 dark:border-orange-900 dark:text-orange-300 dark:hover:bg-orange-950/40"
        >
          {block.text}
          <span aria-hidden>→</span>
        </Link>
      ) : (
        <a
          href={block.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-between gap-3 rounded-2xl border-2 border-orange-200 p-4 font-semibold text-orange-700 transition hover:border-orange-400 hover:bg-orange-50 dark:border-orange-900 dark:text-orange-300 dark:hover:bg-orange-950/40"
        >
          {block.text}
          <span aria-hidden>↗</span>
        </a>
      );
    case "table":
      return (
        <>
        {/* มือถือ: แสดงเป็นการ์ดทีละแถว */}
        <div className="mt-6 flex flex-col gap-3 sm:hidden">
          {block.rows.map((row, r) => (
            <div key={r} className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="font-bold text-orange-600">
                {block.headers[0]} {row[0]}
              </p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {row.slice(1).map((cell, c) => (
                  <div key={c} className="contents">
                    <dt className="text-zinc-500">{block.headers[c + 1]}</dt>
                    <dd className={c === row.length - 2 ? "font-semibold text-orange-700 dark:text-orange-300" : ""}>
                      {cell}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-zinc-200 sm:block dark:border-zinc-800">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead className="bg-orange-500 text-white">
              <tr>
                {block.headers.map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left font-semibold whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-zinc-200 even:bg-zinc-50 dark:border-zinc-800 dark:even:bg-zinc-900">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`px-3 py-2.5 ${c === 0 ? "font-semibold whitespace-nowrap" : ""} ${
                        c === row.length - 1 ? "font-semibold text-orange-700 dark:text-orange-300" : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List
          className={`mt-4 flex flex-col gap-2 pl-6 leading-8 ${
            block.type === "ul" ? "list-disc" : "list-decimal"
          } marker:text-orange-500`}
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      );
    }
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const url = `${channel.siteUrl}/articles/${a.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: "th",
    mainEntityOfPage: url,
    url,
    image: `${channel.siteUrl}${shareImage.url}`,
    author: { "@type": "Person", name: channel.name, url: channel.siteUrl },
    publisher: { "@type": "Person", name: channel.name, url: channel.siteUrl },
  };

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/articles" className="text-sm font-semibold text-orange-600 hover:underline">
        ← บทความทั้งหมด
      </Link>
      <article>
        <p className="mt-6 text-sm text-zinc-500">
          {formatThaiDate(a.date)} · อ่าน {a.readMinutes} นาที
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-snug sm:text-4xl">{a.title}</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{a.description}</p>
        {a.clip && (
          <a
            href={a.clip.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-orange-500 px-5 py-2.5 font-semibold text-white transition hover:bg-orange-600"
          >
            ▷ {a.clip.label}
          </a>
        )}
        <div className="mt-6">
          {a.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </div>
      </article>
      <div className="mt-16 rounded-2xl bg-zinc-100 p-6 text-center dark:bg-zinc-900">
        <p className="font-semibold">ชอบบทความนี้? ติดตามคลิปใหม่ได้ที่ช่อง {channel.name}</p>
        <Link href="/#follow" className="mt-3 inline-block font-semibold text-orange-600 hover:underline">
          ดูช่องทางติดตาม →
        </Link>
      </div>
    </main>
  );
}
