import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { channel } from "../../channel";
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
    },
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
      return <RiegelCalculator />;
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

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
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
