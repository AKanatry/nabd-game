import {
  Flame,
  Sparkles,
  Trophy,
  Users,
  Smartphone,
  Landmark,
  Moon,
  Globe,
  Award,
  Film,
  Cpu,
  Compass,
  Brain,
  Zap,
  Crown,
  Copy,
  Check,
  Share2,
  Volume2,
  VolumeX,
  ArrowLeft,
  Clock,
  RotateCcw,
  Plus,
  Send,
  Wifi,
  WifiOff,
  Lock,
  Eye,
  Skull,
  Target,
  Smile,
  X,
  RefreshCw,
  Heart,
  Shield,
  Download,
  Scissors,
} from 'lucide';

const ICON_MAP = {
  flame: Flame,
  sparkles: Sparkles,
  trophy: Trophy,
  users: Users,
  smartphone: Smartphone,
  landmark: Landmark,
  moon: Moon,
  globe: Globe,
  award: Award,
  film: Film,
  cpu: Cpu,
  compass: Compass,
  brain: Brain,
  zap: Zap,
  crown: Crown,
  copy: Copy,
  check: Check,
  share: Share2,
  volumeOn: Volume2,
  volumeOff: VolumeX,
  arrowLeft: ArrowLeft,
  clock: Clock,
  replay: RotateCcw,
  plus: Plus,
  send: Send,
  wifi: Wifi,
  wifiOff: WifiOff,
  lock: Lock,
  eye: Eye,
  skull: Skull,
  target: Target,
  smile: Smile,
  close: X,
  refresh: RefreshCw,
  heart: Heart,
  shield: Shield,
  download: Download,
  scissors: Scissors,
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
  { id: 'fire', label: 'نار', icon: 'flame', color: '#F43F5E' },
  { id: 'crown', label: 'أسطورة', icon: 'crown', color: '#FBBF24' },
  { id: 'target', label: 'بالصميم', icon: 'target', color: '#10B981' },
  { id: 'laugh', label: 'هههه', icon: 'smile', color: '#38BDF8' },
  { id: 'skull', label: 'قوية', icon: 'skull', color: '#A855F7' },
];
