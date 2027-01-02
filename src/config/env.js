// Environment isolation config (Production vs Staging vs Local Development)
// Prevents development & staging tests from ever colliding with live production rooms, APIs, or storage!

const metaEnv = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};

export const APP_ENV = metaEnv.VITE_APP_ENV || 'production';
export const IS_PROD = APP_ENV === 'production';
export const IS_NON_PROD = !IS_PROD;
export const IS_DEV_SERVER = Boolean(metaEnv.DEV);

export const API_BASE = (
  metaEnv.VITE_API_ORIGIN || 'https://shillatna-api.shillatna-app.workers.dev'
).replace(/\/+$/, '');

export const WS_BASE = `${API_BASE.replace(/^http/i, 'ws')}/ws/room`;

// Separate localStorage namespace so dev/staging testing never pollutes live player profile or seen-history
export const STORAGE_PREFIX = IS_PROD ? 'shillatna_' : 'shillatna_dev_';

export const ENV_BADGE_LABEL =
  APP_ENV === 'staging' ? 'تجريبي' : APP_ENV === 'development' ? 'تطوير' : '';

export const DATA_VERSION = '2027.01.01.1';
