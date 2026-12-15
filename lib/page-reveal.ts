/**
 * Penanda transisi halaman.
 * Saat isi halaman lama sedang pecah, halaman baru sudah dirender tapi masih disembunyikan.
 * Animasi pembuka (ketik nama, foto pecah-menyatu) menunggu sinyal ini supaya tidak
 * "terpakai" selagi halaman belum terlihat.
 */
const KEY = "pageTransition";
const EVENT = "page:reveal";

export function startTransitionFlag() {
  document.documentElement.dataset[KEY] = "running";
}

export function endTransitionFlag() {
  delete document.documentElement.dataset[KEY];
  window.dispatchEvent(new Event(EVENT));
}

export function waitForReveal(): Promise<void> {
  if (typeof document === "undefined" || document.documentElement.dataset[KEY] !== "running") return Promise.resolve();
  return new Promise((resolve) => window.addEventListener(EVENT, () => resolve(), { once: true }));
}
