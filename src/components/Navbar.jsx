import Link from "next/link";
import { Mail, MapPin, Phone, Search } from "lucide-react";

const menus = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Dokter", href: "/dokter" },
  { label: "Jadwal", href: "/jadwal-dokter" },
  { label: "Informasi", href: "/artikel" },
  { label: "Tentang Kami", href: "/tentang" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* TOP BAR */}
      <div className="hidden border-b border-slate-200 bg-slate-50 text-sm text-slate-600 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone size={15} className="text-orange-500" />
              (021) 1234 5678
            </span>

            <span className="flex items-center gap-2">
              <Mail size={15} className="text-orange-500" />
              info@rsiattinhusada.co.id
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={15} className="text-orange-500" />
              Alamat RSI AT-TIN Husada
            </span>
          </div>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-extrabold text-orange-600">
          RSI AT-TIN HUSADA
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-bold uppercase text-slate-700 md:flex">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="transition hover:text-orange-500"
            >
              {menu.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
