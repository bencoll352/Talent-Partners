import type { LucideIcon } from 'lucide-react';

interface BrandIconBadgeProps {
  icon: LucideIcon;
  variant?: 'navy' | 'dark';
  size?: 'md' | 'lg';
}

export function BrandIconBadge({
  icon: Icon,
  variant = 'navy',
  size = 'md',
}: BrandIconBadgeProps) {
  const sizeClass = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const iconClass = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
  const colorClass =
    variant === 'dark'
      ? 'bg-[#009DA5]/15 border border-[#009DA5]/35 text-[#38C6CE]'
      : 'bg-[#062B49] text-[#38C6CE]';

  return (
    <div
      className={`${sizeClass} ${colorClass} rounded-lg flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <Icon className={iconClass} strokeWidth={1.75} />
    </div>
  );
}
