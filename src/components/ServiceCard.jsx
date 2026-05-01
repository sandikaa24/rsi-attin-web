import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  Siren,
  Stethoscope,
  Bed,
  FlaskConical,
  Ambulance,
  Baby,
  Activity,
  ScanLine,
  Pill,
  Skull,
} from "lucide-react";
import { getStrapiMedia } from "@/lib/strapi";

function renderDescription(description) {
  if (!description) return "Informasi layanan kesehatan RSI AT-TIN Husada.";

  if (typeof description === "string") return description;

  if (Array.isArray(description)) {
    return description
      .map((block) => block.children?.map((child) => child.text).join(""))
      .join(" ");
  }

  return "Informasi layanan kesehatan RSI AT-TIN Husada.";
}

function getServiceIcon(title = "") {
  const text = title.toLowerCase();

  if (text.includes("igd") || text.includes("darurat")) return Siren;
  if (text.includes("rawat jalan")) return Stethoscope;
  if (text.includes("rawat inap")) return Bed;
  if (text.includes("lab")) return FlaskConical;
  if (text.includes("ambulans")) return Ambulance;
  if (text.includes("anak")) return Baby;
  if (text.includes("jantung") || text.includes("kardio")) return Activity;
  if (text.includes("radiologi") || text.includes("rontgen")) return Skull;
  if (text.includes("farmasi")) return Pill;

  return HeartPulse;
}

export default function ServiceCard({ service }) {
  const imageUrl = getStrapiMedia(service.image);
  const description = renderDescription(service.description);
  const Icon = getServiceIcon(service.title);
  return (
    <Link
      href={`/layanan/${service.slug}`}
      className="group block overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-900/10"
    >
      <div className="relative h-48 bg-orange-50">
        <div className="relative h-full w-full overflow-hidden">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={service.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-orange-100 to-amber-50">
              <Icon className="h-16 w-16 text-orange-600" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 to-transparent" />
        </div>

        <div className="absolute -bottom-7 left-6 z-20 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-orange-700 shadow-lg ring-1 ring-slate-100">
          <Icon size={22} />
        </div>
      </div>

      <div className="p-6 pt-10">
        <h3 className="text-xl font-bold text-slate-950 transition group-hover:text-orange-700">
          {service.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-bold text-orange-700">
          Selengkapnya
          <ArrowRight
            size={18}
            className="transition duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
