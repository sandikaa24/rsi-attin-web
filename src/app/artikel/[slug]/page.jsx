import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchFromStrapi, getStrapiMedia } from "@/lib/strapi";

function renderText(content) {
  if (!content) return "";

  if (typeof content === "string") return content;

  if (Array.isArray(content)) {
    return content
      .map((block) => block.children?.map((child) => child.text).join(""))
      .join(" ");
  }

  return "";
}

export default async function DetailArtikelPage({ params }) {
  const { slug } = await params;

  const response = await fetchFromStrapi(
    `/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
  );

  const article = response.data?.[0];

  if (!article) notFound();

  const imageUrl = getStrapiMedia(article.image);

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-slate-100 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Link href="/artikel" className="font-bold text-orange-500">
            ← Kembali ke Artikel
          </Link>

          <p className="mt-8 font-bold text-orange-500">Artikel Kesehatan</p>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-950 md:text-5xl">
            {article.title}
          </h1>

          {article.description && (
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              {article.description}
            </p>
          )}
        </div>
      </section>

      <section className="-mt-10 px-6">
        <div className="mx-auto max-w-5xl">
          {imageUrl && (
            <div className="rounded-[2rem] bg-white p-3 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-white">
                <Image
                  src={imageUrl}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1024px"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_320px]">
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="mb-6 border-b border-slate-200 pb-4">
              <p className="text-sm font-bold text-orange-500">
                Edukasi Kesehatan
              </p>
            </div>

            <p className="whitespace-pre-line text-lg leading-9 text-slate-700">
              {renderText(article.content) || "Konten artikel belum tersedia."}
            </p>
          </article>

          <aside className="h-fit rounded-[2rem] bg-slate-50 p-6 ring-1 ring-slate-200">
            <h3 className="text-lg font-bold text-slate-900">
              Informasi RSI AT-TIN Husada
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Dapatkan informasi layanan kesehatan, jadwal dokter, dan fasilitas
              RSI AT-TIN Husada.
            </p>

            <Link
              href="/layanan"
              className="mt-6 block rounded-full bg-orange-500 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Lihat Layanan
            </Link>

            <Link
              href="/kontak"
              className="mt-3 block rounded-full bg-white px-5 py-3 text-center text-sm font-bold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-100"
            >
              Hubungi Kami
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
