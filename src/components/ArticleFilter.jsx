"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";

function getCategory(article) {
  const category = article.category;

  if (!category) return "Umum";

  if (category.name) return category.name;
  if (category.title) return category.title;

  if (category.attributes?.name) return category.attributes.name;
  if (category.attributes?.title) return category.attributes.title;

  return "Umum";
}

export default function ArticleFilter({ articles = [] }) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Semua");

  const normalizedArticles = useMemo(() => {
    return Array.isArray(articles) ? articles : [];
  }, [articles]);

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(
        new Set(
          normalizedArticles
            .map((article) => getCategory(article))
            .filter((item) => typeof item === "string" && item.trim() !== ""),
        ),
      ),
    ],
    [normalizedArticles],
  );

  const filteredArticles = useMemo(() => {
    return normalizedArticles.filter((article) => {
      const searchText = `${article.title || ""} ${article.description || ""} ${
        article.content || ""
      }`.toLowerCase();

      const matchKeyword = searchText.includes(keyword.toLowerCase());
      const matchCategory =
        category === "Semua" || getCategory(article) === category;

      return matchKeyword && matchCategory;
    });
  }, [keyword, category, normalizedArticles]);

  return (
    <div>
      <div className="mb-8 rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Cari artikel kesehatan..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <p className="rounded-2xl bg-orange-50 px-5 py-4 text-sm font-bold text-orange-600">
            {filteredArticles.length} Artikel
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {categories.map((item) => {
            const active = category === item;

            return (
              <button
                key={`category-${item}`}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  active
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                    : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-slate-50 p-10 text-center text-slate-600 ring-1 ring-slate-200">
          Tidak ada artikel yang sesuai dengan pencarian.
        </div>
      )}
    </div>
  );
}
