// Persistent anti-repeat question tracker across sessions

import { STORAGE_PREFIX } from '../config/env.js';

const STORAGE_KEY = `${STORAGE_PREFIX}seen_q_v1`;
const REPORTED_KEY = `${STORAGE_PREFIX}reported_q_v1`;
const MAX_REPORTED = 500;

class SessionMemory {
  constructor() {
    this.seen = this._load();
    this.reported = new Set(this._loadReported());
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  _loadReported() {
    try {
      const list = JSON.parse(localStorage.getItem(REPORTED_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  // A question somebody reported is not dealt again on this device, even after the seen list is cleared
  markReported(id) {
    this.reported.add(id);
    try {
      localStorage.setItem(REPORTED_KEY, JSON.stringify([...this.reported].slice(-MAX_REPORTED)));
    } catch {}
  }

  _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.seen));
    } catch {}
  }

  hasSeen(id) {
    return Boolean(this.seen[id]);
  }

  getSeenCount() {
    return Object.keys(this.seen).length;
  }

  markSeen(ids) {
    const now = Date.now();
    for (const id of ids) {
      if (id) this.seen[id] = now;
    }
    this._save();
  }

  getUnseenFirst(pool) {
    const unseen = [];
    const previouslySeen = [];
    for (const q of pool) {
      if (this.reported.has(q.id)) continue;
      if (this.hasSeen(q.id)) previouslySeen.push(q);
      else unseen.push(q);
    }
    // Sort previously seen by oldest timestamp first if we ever exhaust unseen pool
    previouslySeen.sort((a, b) => (this.seen[a.id] || 0) - (this.seen[b.id] || 0));
    return { unseen, previouslySeen };
  }

  reset() {
    this.seen = {};
    this._save();
  }
}

export const sessionMemory = new SessionMemory();
