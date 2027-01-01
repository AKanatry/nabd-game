// Shared HMAC token helpers (used by the HTTP API and the room Durable Object)
const encoder = new TextEncoder();

async function sha256Bytes(str) {
  return crypto.subtle.digest('SHA-256', encoder.encode(str));
}

export async function sha256Hex(str) {
  const buf = await sha256Bytes(str);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function timingSafeStringEqual(a, b) {
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

async function hmacHex(text, secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const buf = await crypto.subtle.sign('HMAC', key, encoder.encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function signPayload(payloadObj, secret) {
  const payloadB64 = btoa(unescape(encodeURIComponent(JSON.stringify(payloadObj))));
  return `${payloadB64}.${await hmacHex(payloadB64, secret)}`;
}

export async function verifySignedToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payloadB64, sigHex] = token.split('.');
  if (!payloadB64 || !sigHex) return null;
  if (!(await timingSafeStringEqual(sigHex, await hmacHex(payloadB64, secret)))) return null;
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(payloadB64))));
    if (!data || typeof data.exp !== 'number' || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}
