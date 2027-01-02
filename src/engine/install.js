// Installing the app, and the service worker behind offline play
import { IS_DEV_SERVER } from '../config/env.js';
import { gameStore } from './gameStore.js';
import { cacheAppShell, downloadForOffline } from './offline.js';
import { showToast } from '../ui/effects.js';

let installPrompt = null;

function setCanInstall(canInstallPwa) {
  // Redraw only when the button is on screen, so the home entrance is not interrupted
  gameStore.state.canInstallPwa = canInstallPwa;
  if (gameStore.state.showSettingsModal) gameStore.setState({});
}

export async function promptInstall() {
  if (!installPrompt) return;
  installPrompt.prompt();
  try { await installPrompt.userChoice; } catch {}
  installPrompt = null;
  setCanInstall(false);
}

export function initInstall() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
    setCanInstall(true);
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    setCanInstall(false);
    showToast('تم تثبيت شلتنا كتطبيق على جهازك!', 'gold');
  });

  if (!('serviceWorker' in navigator)) return;
  if (IS_DEV_SERVER) {
    // While developing, a cached copy of yesterday's modules only causes confusion
    navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((reg) => reg.unregister()));
    return;
  }
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      reg.update().catch(() => {});
      cacheAppShell();
      // An installed app is expected to work offline, so fetch every question bank in the background
      if (window.matchMedia('(display-mode: standalone)').matches) setTimeout(downloadForOffline, 8000);
    } catch {}
  });
}
