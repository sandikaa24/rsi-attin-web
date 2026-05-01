import { getStrapiMedia } from "@/lib/strapi";

export default function DoctorCard({ doctor }) {
  const data = doctor?.attributes ? doctor.attributes : doctor;
  const imageUrl = getStrapiMedia(data?.photo);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 h-44 w-full overflow-hidden rounded-2xl bg-orange-50">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={data?.name || "Dokter RSI AT-TIN Husada"}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Foto dokter belum tersedia
          </div>
        )}
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        {data?.name || "Nama dokter belum tersedia"}
      </h3>

      <p className="mt-1 text-sm font-semibold text-orange-700">
        {data?.specialist || "Spesialis belum tersedia"}
      </p>

      <p className="mt-4 text-sm text-slate-600">
        {data?.schedule || "Jadwal belum tersedia"}
      </p>
    </div>
  );
}