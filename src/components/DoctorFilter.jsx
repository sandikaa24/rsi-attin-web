"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import DoctorCard from "@/components/DoctorCard";

export default function DoctorFilter({ doctors }) {
  const [keyword, setKeyword] = useState("");
  const [specialist, setSpecialist] = useState("Semua");

  const normalizedDoctors = doctors.map((doctor) =>
    doctor.attributes ? { id: doctor.id, ...doctor.attributes } : doctor
  );

  const specialists = [
    "Semua",
    ...new Set(
      normalizedDoctors.map((doctor) => doctor.specialist).filter(Boolean)
    ),
  ];

  const filteredDoctors = useMemo(() => {
    return normalizedDoctors.filter((doctor) => {
      const searchText = `${doctor.name || ""} ${doctor.specialist || ""} ${
        doctor.schedule || ""
      }`.toLowerCase();

      const matchKeyword = searchText.includes(keyword.toLowerCase());
      const matchSpecialist =
        specialist === "Semua" || doctor.specialist === specialist;

      return matchKeyword && matchSpecialist;
    });
  }, [keyword, specialist, normalizedDoctors]);

  return (
    <div>
      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_260px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Cari nama dokter, spesialis, atau jadwal..."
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

      {filteredDoctors.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-slate-50 p-10 text-center text-slate-600">
          Tidak ada dokter yang sesuai dengan pencarian.
        </div>
      )}
    </div>
  );
}