import { register } from 'node:module';
import crypto from 'node:crypto';

register('./loader.mjs', import.meta.url);
globalThis.WebSocketRequestResponsePair = class {};
// Cloudflare extension that Node does not implement
if (!globalThis.crypto.subtle.timingSafeEqual) {
  globalThis.crypto.subtle.timingSafeEqual = (a, b) => crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}
