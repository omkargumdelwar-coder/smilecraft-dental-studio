import React from 'react';
import {
  Gem,
  HeartHandshake,
  ShieldCheck,
  Smile,
  Sparkles,
  Sun
} from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Sun,
  ShieldCheck,
  Smile,
  Gem,
  HeartHandshake
};

export function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
