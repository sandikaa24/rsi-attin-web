import ArticleFilter from "@/components/ArticleFilter";
import { fetchFromStrapi } from "@/lib/strapi";

export default async function ArtikelPage() {
  const response = await fetchFromStrapi("/articles?populate=*");
  const articles = response.data;

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-bold text-orange-500">Artikel</p>

          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">
            Artikel Kesehatan
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
            Informasi kesehatan terbaru, tips medis, dan edukasi untuk Anda dan
            keluarga dari RSI AT-TIN Husada.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <ArticleFilter articles={articles} />
        </div>
      </section>
    </main>
  );
}