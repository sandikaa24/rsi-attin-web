import { fetchFromStrapi } from "@/lib/strapi";
import DoctorScheduleFilter from "@/components/DoctorScheduleFilter";

export default async function JadwalDokterPage() {
  const response = await fetchFromStrapi("/doctors?populate=*");
  const doctors = response.data;

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-bold text-orange-500">Jadwal Dokter</p>

          <h1 className="mt-3 text-4xl font-extrabold text-slate-950 md:text-5xl">
            Jadwal Praktik Dokter
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
            Jadwal dapat berubah sewaktu-waktu. Silakan hubungi RSI AT-TIN
            Husada untuk konfirmasi jadwal terbaru.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <DoctorScheduleFilter doctors={doctors} />
        </div>
      </section>

      {/* {/* <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200">
            <table className="w-full text-left">
              <thead className="bg-orange-500 text-white">
                <tr>
                  <th className="px-6 py-5 font-bold">Nama Dokter</th>
                  <th className="px-6 py-5 font-bold">Spesialis</th>
                  <th className="px-6 py-5 font-bold">Jadwal</th>
                </tr>
              </thead> */}

              {/* <tbody>
                {doctors.map((doctor) => {
                  const data = doctor.attributes ? doctor.attributes : doctor;

                  return (
                    <tr
                      key={doctor.id}
                      className="border-b border-slate-100 last:border-b-0 hover:bg-orange-50 transition hover:bg-orange-50 transition"
                    >
                      <td className="px-6 py-5 font-bold text-slate-900">
                        {data.name || "-"}
                      </td>
                      <td className="px-6 py-5 text-slate-600">
                        {data.specialist || "-"}
                      </td>
                      <td className="px-6 py-5 text-slate-600">
                        {data.schedule || "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody> */}
            {/* </table>
          </div>
        </div>
      </section> */}
    </main>
  );
}
