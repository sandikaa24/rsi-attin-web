export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold">RSI AT-TIN Husada</h3>
          <p className="mt-3 text-sm text-slate-300">
            Website informasi layanan, dokter, fasilitas, dan kontak rumah sakit.
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Kontak</h4>
          <p className="mt-3 text-sm text-slate-300">Telepon: (isi nomor)</p>
          <p className="text-sm text-slate-300">WhatsApp: (isi nomor)</p>
          <p className="text-sm text-slate-300">Email: info@rsiattinhusada.com</p>
        </div>

        <div>
          <h4 className="font-semibold">Alamat</h4>
          <p className="mt-3 text-sm text-slate-300">
            Alamat RSI AT-TIN Husada
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-slate-400">
        © 2026 RSI AT-TIN Husada. All rights reserved.
      </div>
    </footer>
  );
}