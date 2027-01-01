// Minimal offline QR encoder (byte mode, error level M, versions 1–10) for room invite links
const EC_PER_BLOCK = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
const BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
const TOTAL = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
const ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

function gfMul(a, b) {
  let r = 0;
  for (let i = 7; i >= 0; i -= 1) {
    r = (r << 1) ^ ((r >>> 7) * 0x11d);
    r ^= ((b >>> i) & 1) * a;
  }
  return r;
}

function rsRemainder(data, degree) {
  const gen = new Array(degree).fill(0);
  gen[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i += 1) {
    for (let j = 0; j < degree; j += 1) {
      gen[j] = gfMul(gen[j], root) ^ (j + 1 < degree ? gen[j + 1] : 0);
    }
    root = gfMul(root, 2);
  }
  const rem = new Array(degree).fill(0);
  for (const byte of data) {
    const factor = byte ^ rem.shift();
    rem.push(0);
    gen.forEach((g, i) => { rem[i] ^= gfMul(g, factor); });
  }
  return rem;
}

function buildCodewords(bytes) {
  const version = TOTAL.findIndex((total, i) => {
    const capacityBits = (total - EC_PER_BLOCK[i] * BLOCKS[i]) * 8;
    return 4 + (i < 9 ? 8 : 16) + bytes.length * 8 <= capacityBits;
  }) + 1;
  if (!version) return null;
  const i = version - 1;
  const dataLen = TOTAL[i] - EC_PER_BLOCK[i] * BLOCKS[i];

  const bits = [];
  const push = (value, len) => { for (let b = len - 1; b >= 0; b -= 1) bits.push((value >>> b) & 1); };
  push(0b0100, 4);
  push(bytes.length, version < 10 ? 8 : 16);
  bytes.forEach((b) => push(b, 8));
  push(0, Math.min(4, dataLen * 8 - bits.length));
  push(0, (8 - (bits.length % 8)) % 8);
  const data = [];
  for (let k = 0; k < bits.length; k += 8) data.push(parseInt(bits.slice(k, k + 8).join(''), 2));
  for (let pad = 0xec; data.length < dataLen; pad ^= 0xec ^ 0x11) data.push(pad);

  const shortLen = Math.floor(dataLen / BLOCKS[i]);
  const longBlocks = dataLen % BLOCKS[i];
  const blocks = [];
  let offset = 0;
  for (let b = 0; b < BLOCKS[i]; b += 1) {
    const len = shortLen + (b >= BLOCKS[i] - longBlocks ? 1 : 0);
    const chunk = data.slice(offset, offset + len);
    offset += len;
    blocks.push({ data: chunk, ec: rsRemainder(chunk, EC_PER_BLOCK[i]) });
  }
  const out = [];
  for (let k = 0; k <= shortLen; k += 1) blocks.forEach((b) => { if (k < b.data.length) out.push(b.data[k]); });
  for (let k = 0; k < EC_PER_BLOCK[i]; k += 1) blocks.forEach((b) => out.push(b.ec[k]));
  return { version, codewords: out };
}

export function qrMatrix(text) {
  const built = buildCodewords(Array.from(new TextEncoder().encode(text)));
  if (!built) return null;
  const { version, codewords } = built;
  const size = version * 4 + 17;
  const grid = Array.from({ length: size }, () => new Array(size).fill(false));
  const fixed = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (x, y, dark) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    grid[y][x] = Boolean(dark);
    fixed[y][x] = true;
  };

  for (let k = 0; k < size; k += 1) { set(6, k, k % 2 === 0); set(k, 6, k % 2 === 0); }
  [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([cx, cy]) => {
    for (let dy = -4; dy <= 4; dy += 1) {
      for (let dx = -4; dx <= 4; dx += 1) {
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        set(cx + dx, cy + dy, d !== 2 && d !== 4);
      }
    }
  });
  const centers = ALIGN[version - 1];
  const last = centers.length - 1;
  centers.forEach((cx, a) => centers.forEach((cy, b) => {
    if ((a === 0 && b === 0) || (a === 0 && b === last) || (a === last && b === 0)) return;
    for (let dy = -2; dy <= 2; dy += 1) {
      for (let dx = -2; dx <= 2; dx += 1) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }));

  // Format info: level M (00) with mask 0
  const mask = 0;
  let rem = mask;
  for (let k = 0; k < 10; k += 1) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const format = ((mask << 10) | rem) ^ 0x5412;
  const bit = (v, n) => (v >>> n) & 1;
  for (let k = 0; k <= 5; k += 1) set(8, k, bit(format, k));
  set(8, 7, bit(format, 6));
  set(8, 8, bit(format, 7));
  set(7, 8, bit(format, 8));
  for (let k = 9; k < 15; k += 1) set(14 - k, 8, bit(format, k));
  for (let k = 0; k < 8; k += 1) set(size - 1 - k, 8, bit(format, k));
  for (let k = 8; k < 15; k += 1) set(8, size - 15 + k, bit(format, k));
  set(8, size - 8, true);

  if (version >= 7) {
    let v = version;
    for (let k = 0; k < 12; k += 1) v = (v << 1) ^ ((v >>> 11) * 0x1f25);
    const info = (version << 12) | v;
    for (let k = 0; k < 18; k += 1) {
      const a = size - 11 + (k % 3);
      const b = Math.floor(k / 3);
      set(a, b, bit(info, k));
      set(b, a, bit(info, k));
    }
  }

  let idx = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step += 1) {
      for (let j = 0; j < 2; j += 1) {
        const x = right - j;
        const y = ((right + 1) & 2) === 0 ? size - 1 - step : step;
        if (fixed[y][x]) continue;
        const dark = idx < codewords.length * 8 ? (codewords[idx >>> 3] >>> (7 - (idx & 7))) & 1 : 0;
        idx += 1;
        grid[y][x] = Boolean(dark ^ ((x + y) % 2 === 0 ? 1 : 0));
      }
    }
  }
  return grid;
}

export function renderQrSvg(text, label = 'رمز QR للانضمام') {
  const grid = qrMatrix(text);
  if (!grid) return '';
  const quiet = 4;
  const size = grid.length + quiet * 2;
  let path = '';
  grid.forEach((row, y) => row.forEach((dark, x) => { if (dark) path += `M${x + quiet} ${y + quiet}h1v1h-1z`; }));
  return `<svg class="bc-qr" viewBox="0 0 ${size} ${size}" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
}
