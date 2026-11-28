// Menambahkan awalan "base" (misalnya /selangit-web) ke alamat internal.
// Bila situs nanti dipindah ke domain sendiri tanpa base, fungsi ini tidak mengubah apa pun.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function u(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith("#")) return path;
  if (base && (path === base || path.startsWith(base + "/"))) return path;
  return base + (path.startsWith("/") ? path : "/" + path);
}
