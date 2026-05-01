import Link from "next/link";
import Image from "next/image";
import { getStrapiMedia } from "@/lib/strapi";

function getCategory(article) {
  const category = article.category;

  if (!category) return "Umum";
  if (category.name) return category.name;
  if (category.title) return category.title;
  if (category.attributes?.name) return category.attributes.name;
  if (category.attributes?.title) return category.attributes.title;

  return "Umum";
}

export default function ArticleCard({ article }) {
  const data = article.attributes ? article.attributes : article;
  const imageUrl = getStrapiMedia(data.image);
  const categoryName = getCategory(data);

  return (
    <Link
      href={`/artikel/${data.slug}`}
      className="group block overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={data.title}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Gambar artikel
          </div>
        )}

        <div className="absolute left-4 top-4 rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
          {categoryName}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-orange-500">
          {data.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
          {data.description || "Klik untuk membaca artikel lengkap."}
        </p>

        <div className="mt-5 text-sm font-bold text-orange-500">
          Baca Selengkapnya →
        </div>
      </div>
    </Link>
  );
}