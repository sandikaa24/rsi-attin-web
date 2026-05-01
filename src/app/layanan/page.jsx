import ServiceCard from "@/components/ServiceCard";
import { fetchFromStrapi } from "@/lib/strapi";
import { Clock, ShieldCheck, Stethoscope } from "lucide-react";
import ServiceFilter from "@/components/ServiceFilter";


export default async function LayananPage() {
  const response = await fetchFromStrapi("/services?populate=*");
  const services = response.data;

  return (
    <>
      <section className="bg-gradient-to-br from-orange-50 via-white to-sky-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="font-semibold text-orange-700">Layanan Kami</p>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
              Layanan Kesehatan Terbaik untuk Anda
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              RSI AT-TIN Husada menyediakan berbagai layanan kesehatan modern
              dengan tenaga medis profesional untuk memastikan pelayanan
              terbaik.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-slate-100">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-700">
              <Clock size={28} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">IGD 24 Jam</h2>

            <p className="mt-3 leading-7 text-slate-600">
              Layanan darurat siap melayani pasien setiap saat dengan respon
              cepat.
            </p>

            <p className="mt-6 text-2xl font-bold text-orange-700">
              (Isi nomor IGD)
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-2xl">
            <p className="font-semibold text-orange-700">Semua Layanan</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Pilih layanan sesuai kebutuhan Anda
            </h2>

            <p className="mt-4 text-slate-600">
              Temukan informasi layanan RSI AT-TIN Husada secara lengkap dan
              mudah.
            </p>
          </div>

          <ServiceFilter services={services} />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100">
            <Stethoscope className="text-orange-700" size={30} />
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Dokter Berpengalaman
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tim dokter profesional dengan pengalaman di berbagai bidang medis.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100">
            <ShieldCheck className="text-orange-700" size={30} />
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Fasilitas Modern
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Peralatan medis modern untuk diagnosis dan perawatan optimal.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100">
            <Clock className="text-orange-700" size={30} />
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Pelayanan 24 Jam
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              IGD dan layanan darurat tersedia setiap saat.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
