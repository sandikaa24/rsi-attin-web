import Link from "next/link";
import Image from "next/image";
import DoctorCard from "@/components/DoctorCard";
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

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const response = await fetchFromStrapi(
    `/services?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );

  const service = response.data?.[0];

  if (!service) {
    return {
      title: service.title,
    };
  }

  const description =
    renderText(service.description) ||
    `Informasi layanan ${service.title} di RSI AT-TIN Husada.`;

  return {
  title: service.title,
  description: description.slice(0, 155),
  openGraph: {
    title: service.title,
    description: description.slice(0, 155),
    type: "website",
    images: service.image?.[0]?.url
      ? [`${process.env.NEXT_PUBLIC_STRAPI_URL}${service.image[0].url}`]
      : [],
  },
};
}

export default async function DetailLayananPage({ params }) {
  const { slug } = await params;

  const response = await fetchFromStrapi(
  `/services?filters[slug][$eq]=${encodeURIComponent(
    slug
  )}&populate[0]=image&populate[1]=doctors.photo`
);

  const service = response.data?.[0];

  if (!service) notFound();

  const imageUrl = getStrapiMedia(service.image);
  const doctors = Array.isArray(service.doctors)
  ? service.doctors
  : service.doctors?.data || [];

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div className="relative h-[420px] w-full overflow-hidden rounded-3xl bg-orange-50 ring-1 ring-slate-200">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-500">
                Gambar layanan belum tersedia
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
            <Link
              href="/layanan"
              className="text-sm font-semibold text-orange-700"
            >
              ← Kembali ke Layanan
            </Link>

            <h1 className="mt-4 text-4xl font-bold text-slate-950">
              {service.title}
            </h1>

            <p className="mt-6 leading-8 text-slate-600">
              {renderText(service.description) ||
                "Deskripsi layanan belum tersedia."}
            </p>

            <div className="mt-10 rounded-3xl bg-orange-50 p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Butuh bantuan?
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Hubungi RSI AT-TIN Husada untuk informasi lebih lanjut mengenai
                layanan ini.
              </p>

              <a
                href="https://wa.me/6280000000000"
                className="mt-4 inline-block rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white"
              >
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <p className="font-semibold text-orange-700">Dokter Terkait</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Dokter yang melayani {service.title}
            </h2>
          </div>

          {doctors.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-slate-50 p-6 text-slate-600">
              Belum ada dokter terkait untuk layanan ini.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}