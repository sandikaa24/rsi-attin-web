export default function TentangPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* HERO */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="font-semibold text-orange-600">
            Tentang Kami
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            RSI AT-TIN Husada
          </h1>

          <p className="mt-6 text-lg text-slate-600">
            Rumah sakit dengan pelayanan Islami, modern, dan terpercaya untuk
            memberikan perawatan terbaik bagi masyarakat.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          {/* VISI */}
          <div className="rounded-3xl bg-orange-50 p-8 ring-1 ring-orange-100">
            <h2 className="text-2xl font-bold text-orange-600">Visi</h2>
            <p className="mt-4 text-slate-700 leading-7">
              Menjadi rumah sakit Islami yang unggul dalam pelayanan kesehatan
              modern dan terpercaya di masyarakat.
            </p>
          </div>

          {/* MISI */}
          <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
            <h2 className="text-2xl font-bold text-orange-600">Misi</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>• Memberikan pelayanan kesehatan berkualitas</li>
              <li>• Mengedepankan nilai-nilai Islami</li>
              <li>• Menggunakan teknologi medis modern</li>
              <li>• Mengutamakan keselamatan pasien</li>
            </ul>
          </div>
        </div>
      </section>

      {/* NILAI */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold">Nilai Kami</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <h3 className="font-bold text-orange-600">Amanah</h3>
              <p className="mt-2 text-sm text-slate-600">
                Memberikan pelayanan dengan penuh tanggung jawab.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <h3 className="font-bold text-orange-600">Profesional</h3>
              <p className="mt-2 text-sm text-slate-600">
                Dikerjakan oleh tenaga medis berpengalaman.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <h3 className="font-bold text-orange-600">Peduli</h3>
              <p className="mt-2 text-sm text-slate-600">
                Mengutamakan kenyamanan dan keselamatan pasien.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}