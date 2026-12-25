export const ALGOS = [['SHA-256', 'SHA-256'], ['SHA-512', 'SHA-512'], ['SHA-1', 'SHA-1']];

export async function digest(algo, data) {
  const buf = await crypto.subtle.digest(algo, typeof data === 'string' ? new TextEncoder().encode(data) : data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export const sameHash = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
