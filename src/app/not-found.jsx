import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">
      <h1 className="text-5xl font-bold text-slate-950">
        Halaman tidak ditemukan
      </h1>

      <p className="mt-4 text-slate-600">
        Maaf, halaman yang Anda cari tidak tersedia.
      </p>

      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}