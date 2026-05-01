import { Mail, MapPin, Phone } from "lucide-react";
import WhatsAppContactForm from "@/components/WhatsAppContactForm";

export default function KontakPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* HERO */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-bold text-orange-500">Kontak</p>

          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">
            Hubungi Kami
          </h1>

          <p className="mt-5 max-w-2xl text-slate-600 leading-8">
            Kami siap membantu Anda. Hubungi RSI AT-TIN Husada untuk informasi
            layanan, jadwal dokter, atau keadaan darurat.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
          {/* INFO */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h3 className="text-lg font-bold">Informasi Kontak</h3>

              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <Phone className="text-orange-500" size={18} />
                  (021) 1234 5678
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="text-orange-500" size={18} />
                  WhatsApp: 0812-XXXX-XXXX
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-orange-500" size={18} />
                  info@rsiattinhusada.com
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 text-orange-500" size={18} />
                  <span>Jl. Raya Pendidikan No. 99, Jakarta Timur</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="rounded-3xl bg-orange-500 p-6 text-white shadow-lg">
              <h3 className="text-lg font-bold">Darurat?</h3>
              <p className="mt-2 text-sm">
                Hubungi IGD kami 24 jam untuk penanganan cepat.
              </p>

              <p className="mt-4 text-2xl font-extrabold">(Isi Nomor IGD)</p>
            </div>
          </div>

          {/* MAP */}
          <div className="overflow-hidden rounded-3xl shadow-sm ring-1 ring-slate-200">
            <iframe
              src="https://www.google.com/maps?q=Jakarta&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[450px] w-full border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-2xl font-bold text-center">Kirim Pesan</h2>

            <WhatsAppContactForm
              className="mt-6 space-y-4"
              action="https://wa.me/62895393681981"
              method="get"
              target="_blank"
            >
              <input
                type="text"
                name="text"
                placeholder="Nama"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none"
              />

              <input
                type="text"
                placeholder="Nomor WhatsApp"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none"
              />

              <textarea
                placeholder="Pesan"
                rows="4"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none"
              ></textarea>

              <a
                href="https://wa.me/895393681981?text=Halo%20RSI%20AT-TIN%20Husada,%20saya%20ingin%20bertanya%20tentang%20layanan%20rumah%20sakit."
                target="_blank"
                className="block w-full rounded-xl bg-orange-500 py-3 text-center font-bold text-white transition hover:bg-orange-600"
              >
                Kirim via WhatsApp
              </a>
            </WhatsAppContactForm>
          </div>
        </div>
      </section>
    </main>
  );
}
