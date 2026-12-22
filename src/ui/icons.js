import {
  Heart,
  Sparkles,
  Flame,
  Zap,
  Users,
  Smartphone,
  Copy,
  Check,
  Share2,
  Volume2,
  VolumeX,
  ArrowLeft,
  Clock,
  Trophy,
  RotateCcw,
  Plus,
  Send,
  Wifi,
  WifiOff,
  Lock,
  Eye,
  MessageCircleHeart,
  Smile,
  Star,
  X,
} from 'lucide';

const ICON_MAP = {
  heart: Heart,
  sparkles: Sparkles,
  flame: Flame,
  zap: Zap,
  users: Users,
  smartphone: Smartphone,
  copy: Copy,
  check: Check,
  share: Share2,
  volumeOn: Volume2,
  volumeOff: VolumeX,
  arrowLeft: ArrowLeft,
  clock: Clock,
  trophy: Trophy,
  replay: RotateCcw,
  plus: Plus,
  send: Send,
  wifi: Wifi,
  wifiOff: WifiOff,
  lock: Lock,
  eye: Eye,
  chatHeart: MessageCircleHeart,
  smile: Smile,
  star: Star,
  close: X,
};

export function icon(name, size = 18, strokeWidth = 2.1, cls = '') {
  const def = ICON_MAP[name];
  if (!def) return '';
  const children = def
    .map(([tag, attrs]) => {
      const attrStr = Object.entries(attrs)
        .map(([k, v]) => `${k}="${v}"`)
        .join(' ');
      return `<${tag} ${attrStr} />`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${children}</svg>`;
}

export const REACTIONS = [
  { id: 'heart', label: 'حب', icon: 'heart', color: '#E85D75' },
  { id: 'fire', label: 'نار', icon: 'flame', color: '#F0B055' },
  { id: 'laugh', label: 'ضحك', icon: 'smile', color: '#52C997' },
  { id: 'star', label: 'واو', icon: 'star', color: '#E6B87A' },
  { id: 'spark', label: 'توافق', icon: 'sparkles', color: '#C693E8' },
];

export function pulseWaveSvg(isGold = false) {
  return `
    <svg class="pulse-svg" viewBox="0 0 280 28" preserveAspectRatio="none" aria-hidden="true">
      <path
        class="pulse-line ${isGold ? 'is-gold' : ''}"
        d="M0 14 L92 14 L104 14 L112 4 L122 24 L134 2 L146 25 L156 10 L164 14 L280 14"
      />
    </svg>
  `;
}
