import { fetchFromStrapi } from "@/lib/strapi";
import DoctorFilter from "@/components/DoctorFilter";

export default async function DokterPage() {
  const response = await fetchFromStrapi("/doctors?populate=*");
  const doctors = response.data;

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-bold text-orange-500">Dokter</p>

          <h1 className="mt-3 text-4xl font-extrabold text-slate-950 md:text-5xl">
            Dokter RSI AT-TIN Husada
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
            Informasi dokter dan tenaga medis yang melayani pasien di RSI
            AT-TIN Husada.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <DoctorFilter doctors={doctors} />
        </div>
      </section>
    </main>
  );
}