import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { fetchFromStrapi } from "@/lib/strapi";
import Image from "next/image";
import {
  Ambulance,
  CalendarDays,
  Clock,
  FlaskConical,
  Hospital,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Ambulance,
    title: "IGD 24 Jam",
    desc: "Layanan darurat siap setiap saat",
  },
  {
    icon: Stethoscope,
    title: "Poli Lengkap",
    desc: "Berbagai layanan pemeriksaan",
  },
  {
    icon: Users,
    title: "Dokter Profesional",
    desc: "Tenaga medis berpengalaman",
  },
  {
    icon: Hospital,
    title: "Fasilitas Modern",
    desc: "Didukung peralatan medis terkini",
  },
];

const stats = [
  { value: "24 Jam", label: "Siap Melayani" },
  { value: "50+", label: "Fasilitas Medis" },
  { value: "100+", label: "Dokter & Tenaga Medis" },
];

export default async function HomePage() {
  const serviceRes = await fetchFromStrapi(
    "/services?populate=*&pagination[limit]=6",
  );

  const services = serviceRes.data;

  return (
    <main className="bg-white text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0">
          <Image
            src="/images/rsi3.png"
            alt="RSI AT-TIN Husada"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:py-36">
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Layanan Kesehatan
              <span className="block text-orange-500">Terbaik untuk Anda</span>
              dan Keluarga
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              RSI AT-TIN Husada hadir dengan pelayanan profesional, fasilitas
              modern, dan teknologi terkini untuk kesehatan yang lebih baik.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
              >
                <Phone size={18} />
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING FEATURES */}
      <section className="relative z-10 -mt-16 px-6">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-slate-100 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div key={item.title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                <item.icon size={36} />
              </div>

              <h3 className="mt-4 font-bold text-slate-900">{item.title}</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-bold text-orange-500">Layanan Kami</p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-950 md:text-4xl">
                Pilih layanan sesuai kebutuhan Anda
              </h2>
            </div>

            <Link
              href="/layanan"
              className="font-bold text-orange-500 hover:text-orange-600"
            >
              Lihat semua layanan →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-slate-100 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <ShieldCheck className="text-orange-500" size={42} />
            <h2 className="mt-5 text-3xl font-extrabold text-slate-950">
              Tentang RSI AT-TIN Husada
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Rumah sakit Islam modern yang berkomitmen memberikan pelayanan
              kesehatan berkualitas, amanah, profesional, dan penuh kepedulian.
            </p>

            <Link
              href="/tentang"
              className="mt-8 inline-flex rounded-full bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Tentang Kami
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
              <p className="text-4xl font-extrabold text-orange-500">Amanah</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Pelayanan dengan tanggung jawab dan nilai Islami.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
              <p className="text-4xl font-extrabold text-orange-500">Modern</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Didukung fasilitas dan teknologi medis yang terus berkembang.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:col-span-2">
              <p className="text-4xl font-extrabold text-orange-500">
                Peduli Pasien
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Mengutamakan kenyamanan, keselamatan, dan kebutuhan pasien.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
