const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

/* 🔥 TAMBAHKAN INI */
export async function fetchFromStrapi(path) {
  const url = `${STRAPI_URL}/api${path}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    },
    next: {
      revalidate: 60,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("STRAPI ERROR:", res.status, url, errorText);
    throw new Error(`Gagal mengambil data dari Strapi: ${res.status}`);
  }

  return res.json();
}

/* SUDAH BENAR (punyamu) */
// export function getStrapiMedia(media) {
//   if (!media) return null;

//   let url = null;

//   if (Array.isArray(media)) {
//     url = media[0]?.url;
//   } else {
//     url =
//       media?.url ||
//       media?.attributes?.url ||
//       media?.data?.attributes?.url;
//   }

//   if (!url) return null;

//   return url.startsWith("http")
//     ? url
//     : `${process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"}${url}`;
// }

export function getStrapiMedia(media) {
  if (!media) return null;

  const url =
    media?.url ||
    media?.attributes?.url ||
    media?.data?.attributes?.url ||
    media?.[0]?.url;

  if (!url) return null;

  if (url.startsWith("http")) {
    return url;
  }

  return `${STRAPI_URL}${url}`;
}