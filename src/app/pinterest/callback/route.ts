import { type NextRequest } from 'next/server';

/**
 * Callback Pinterest universal (pemilik, 30 Nov 2026: „bikinin https://xaa.es/pinterest/callback nya yg universal, supaya
 * bisa di pakai di website manapun, dan bisa ngelakuin semuanya di pinterest“).
 *
 * Alamat ini yang terdaftar di aplikasi Pinterest pemilik. xaa.es TIDAK menyimpan apa pun: `code` dan `state` diteruskan
 * apa adanya ke hub aisign.my.id, yang memeriksa tanda tangan state, menukar kode dengan kunci aplikasi dari R2 privat
 * (redirect_uri tetap alamat ini), menyimpan token di R2, lalu mengembalikan pengguna ke situs asal yang tercatat di state.
 */
export const dynamic = 'force-dynamic';

const HUB = process.env.AISIGN_ORIGIN || 'https://aisign.my.id';
const IZIN = ['code', 'state', 'error', 'error_description'];

export function GET(req: NextRequest) {
  const asal = new URL(req.url).searchParams;
  const q = new URLSearchParams();
  for (const k of IZIN) { const v = asal.get(k); if (v && v.length <= 2048) q.set(k, v); }
  return new Response(null, { status: 302, headers: { Location: `${HUB}/oauth/pinterest/callback?${q}`, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
}
