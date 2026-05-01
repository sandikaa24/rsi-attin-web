import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
  default: "RSI AT-TIN Husada",
  template: "%s | RSI AT-TIN Husada",
},
  description:
    "Website informasi resmi RSI AT-TIN Husada: layanan, dokter, jadwal, fasilitas, dan kontak rumah sakit.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
