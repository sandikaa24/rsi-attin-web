"use client";

import { useState } from "react";

export default function WhatsAppContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const whatsappNumber = "62895393681981"; // ganti nomor RS

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const text = `
Halo RSI AT-TIN Husada,

Saya ingin bertanya mengenai layanan rumah sakit.

Nama: ${form.name}
Nomor WhatsApp: ${form.phone}
Pesan: ${form.message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(url, "_blank");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Nama"
        required
        className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none"
      />

      <input
        type="text"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Nomor WhatsApp"
        required
        className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none"
      />

      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Pesan"
        rows="4"
        required
        className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-orange-500 focus:outline-none"
      />

      <button
        type="submit"
        className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
      >
        Kirim via WhatsApp
      </button>
    </form>
  );
}