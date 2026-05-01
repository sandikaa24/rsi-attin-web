import { facilities } from "@/data/facilities";

export default function FasilitasPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="font-semibold text-emerald-700">Fasilitas</p>

      <h1 className="mt-2 text-4xl font-bold text-slate-950">
        Fasilitas RSI AT-TIN Husada
      </h1>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {facilities.map((item) => (
          <div key={item.title} className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}