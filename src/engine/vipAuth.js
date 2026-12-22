// VIP Single-Room Access Vault
// Each passcode maps to ONE unique VIP member slot (SHA-256 hashed — no plaintext codes in bundle).

const SALT = 'shillatna-vip-salt::';

export const VIP_SLOTS = [
  { id: 'vip-1', label: 'VIP #1 • القائد', isOwner: true, color: '#FBBF24', hash: 'a2936a507fedc5a1db449eeb308f85983dd8cdbfddd2452ac53bc66ba10854e3' },
  { id: 'vip-2', label: 'VIP #2', isOwner: false, color: '#F43F5E', hash: 'cb38c8a6e9ad3cf91a4d663bf480bb40bd21aede3d0d8c09b8d5f552e6a33f2d' },
  { id: 'vip-3', label: 'VIP #3', isOwner: false, color: '#FB7185', hash: '6d3c9741d2dd6972605178d79b1963659726ed0e7159823b3232a098a8246f35' },
  { id: 'vip-4', label: 'VIP #4', isOwner: false, color: '#E879F9', hash: 'e0c1dfb565796541fbf2a2437fcda6504321166f943b023f6a0546f770f997f8' },
  { id: 'vip-5', label: 'VIP #5', isOwner: false, color: '#F59E0B', hash: 'c70947e19e06b1d56608a7a6cb85ebf3c7ae01df6b0f93e76d0ef0fabc8816a0' },
  { id: 'vip-6', label: 'VIP #6', isOwner: false, color: '#38BDF8', hash: 'cae0b76b6ffbaab31ad4dd3e9f8aa9684fa04854ae0588cf2eee1d93a702b229' },
  { id: 'vip-7', label: 'VIP #7', isOwner: false, color: '#A855F7', hash: '81b4628e6ea90906ebbc833a983b2477b9a8516411129083b5eb5a1e47474cba' },
  { id: 'vip-8', label: 'VIP #8', isOwner: false, color: '#10B981', hash: 'aedb2110d93b7c0cb1c92aadf3317352f547d0b6da96ed9e8310eb2ea4013444' },
];

// Compact pure-JS SHA-256 so auth works on HTTPS, localhost, and LAN HTTP alike
function sha256Hex(asciiStr) {
  const bytes = new TextEncoder().encode(asciiStr);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let i = 0; i < paddedLen; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4, false);
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H = [(H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
      (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0];
  }
  return H.map((x) => x.toString(16).padStart(8, '0')).join('');
}

export function verifyVipPasscode(rawInput) {
  const normalized = String(rawInput || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!normalized) {
    return { ok: false, error: 'أدخل كلمة مرور VIP الخاصة بك' };
  }
  const hash = sha256Hex(`${SALT}${normalized}`);
  const slot = VIP_SLOTS.find((s) => s.hash === hash);
  if (!slot) {
    return { ok: false, error: 'كلمة المرور غير صحيحة — غرفة VIP للأعضاء المصرح لهم فقط' };
  }
  return { ok: true, slot, hash };
}

export function verifyVipHash(hash) {
  return VIP_SLOTS.find((s) => s.hash === hash) || null;
}
