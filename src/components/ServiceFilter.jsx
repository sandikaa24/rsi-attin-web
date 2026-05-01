"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";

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

function getCategory(title = "") {
  const text = title.toLowerCase();

  if (text.includes("poli")) return "Poliklinik";
  if (text.includes("igd") || text.includes("darurat")) return "Darurat";
  if (text.includes("rawat")) return "Rawat";
  if (text.includes("lab") || text.includes("radiologi")) return "Penunjang";
  if (text.includes("farmasi")) return "Farmasi";

  return "Lainnya";
}

export default function ServiceFilter({ services }) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Semua");

  const normalizedServices = services.map((service) =>
    service.attributes ? { id: service.id, ...service.attributes } : service
  );

  const servicesWithCategory = normalizedServices.map((service) => ({
    ...service,
    category: getCategory(service.title),
  }));

  const categories = [
    "Semua",
    ...new Set(servicesWithCategory.map((service) => service.category)),
  ];

  const filteredServices = useMemo(() => {
    return servicesWithCategory.filter((service) => {
      const searchText = `${service.title || ""} ${renderText(
        service.description
      )}`.toLowerCase();

      const matchKeyword = searchText.includes(keyword.toLowerCase());
      const matchCategory =
        category === "Semua" || service.category === category;

      return matchKeyword && matchCategory;
    });
  }, [keyword, category, servicesWithCategory]);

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
              placeholder="Cari layanan, poli, atau fasilitas..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <p className="rounded-2xl bg-orange-50 px-5 py-4 text-sm font-bold text-orange-600">
            {filteredServices.length} Layanan
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {categories.map((item) => {
            const active = category === item;

            return (
              <button
                key={item}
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

      {filteredServices.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-slate-50 p-10 text-center text-slate-600 ring-1 ring-slate-200">
          Tidak ada layanan yang sesuai dengan pencarian.
        </div>
      )}
    </div>
  );
}