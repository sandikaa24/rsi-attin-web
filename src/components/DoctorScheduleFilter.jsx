"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export default function DoctorScheduleFilter({ doctors }) {
  const [keyword, setKeyword] = useState("");
  const [specialist, setSpecialist] = useState("Semua");

  const normalizedDoctors = doctors.map((doctor) =>
    doctor.attributes ? { id: doctor.id, ...doctor.attributes } : doctor
  );

  const specialists = [
    "Semua",
    ...new Set(normalizedDoctors.map((doctor) => doctor.specialist).filter(Boolean)),
  ];

  const filteredDoctors = useMemo(() => {
    return normalizedDoctors.filter((doctor) => {
      const matchKeyword =
        doctor.name?.toLowerCase().includes(keyword.toLowerCase()) ||
        doctor.schedule?.toLowerCase().includes(keyword.toLowerCase()) ||
        doctor.specialist?.toLowerCase().includes(keyword.toLowerCase());

      const matchSpecialist =
        specialist === "Semua" || doctor.specialist === specialist;

      return matchKeyword && matchSpecialist;
    });
  }, [keyword, specialist, normalizedDoctors]);

  return (
    <div>
      <div className="mb-8 grid gap-4 md:grid-cols-[1fr_260px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Cari nama dokter, spesialis, atau hari praktik..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 py-4 pl-11 pr-4 outline-none transition focus:border-orange-500"
          />
        </div>

        <select
          value={specialist}
          onChange={(e) => setSpecialist(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 px-4 py-4 outline-none transition focus:border-orange-500"
        >
          {specialists.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200">
        <table className="w-full text-left">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="px-6 py-5 font-bold">Nama Dokter</th>
              <th className="px-6 py-5 font-bold">Spesialis</th>
              <th className="px-6 py-5 font-bold">Jadwal</th>
            </tr>
          </thead>

          <tbody>
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor) => (
                <tr
                  key={doctor.id}
                  className="border-b border-slate-100 transition last:border-b-0 hover:bg-orange-50"
                >
                  <td className="px-6 py-5 font-bold text-slate-900">
                    {doctor.name || "-"}
                  </td>
                  <td className="px-6 py-5 text-slate-600">
                    {doctor.specialist || "-"}
                  </td>
                  <td className="px-6 py-5 text-slate-600">
                    {doctor.schedule || "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-slate-500">
                  Tidak ada jadwal dokter yang sesuai.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}