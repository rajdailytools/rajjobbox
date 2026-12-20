import React from 'react';
import { IconResolver } from './IconResolver';

export function CategoryIcon3D({
  iconName,
  gradient,
  size = 'md',
  className = '',
}: {
  iconName: string;
  gradient: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeCls =
    size === 'lg'
      ? 'w-20 h-20'
      : size === 'sm'
      ? 'w-11 h-11'
      : 'w-14 h-14';
  const iconCls =
    size === 'lg'
      ? 'w-9 h-9'
      : size === 'sm'
      ? 'w-5 h-5'
      : 'w-7 h-7';

  return (
    <div
      className={`relative ${sizeCls} rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-[0_8px_20px_-4px_rgba(16,19,63,0.45),inset_0_2px_4px_rgba(255,255,255,0.45),inset_0_-3px_6px_rgba(0,0,0,0.22)] border border-white/40 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 rounded-2xl rjb-specular" />
      <IconResolver name={iconName} className={`${iconCls} text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] relative z-10`} />
    </div>
  );
}

export function CategoryCircleIcon3D({
  iconName,
  gradient,
  size = 'md',
  className = '',
}: {
  iconName: string;
  gradient: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeCls =
    size === 'lg'
      ? 'w-18 h-18'
      : size === 'sm'
      ? 'w-10 h-10'
      : 'w-14 h-14';
  const iconCls =
    size === 'lg'
      ? 'w-8 h-8'
      : size === 'sm'
      ? 'w-5 h-5'
      : 'w-6 h-6';

  return (
    <div
      className={`relative ${sizeCls} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-[0_8px_22px_-4px_rgba(16,19,63,0.42),inset_0_3px_6px_rgba(255,255,255,0.5),inset_0_-4px_8px_rgba(0,0,0,0.2)] border-2 border-white/55 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 rounded-full rjb-specular" />
      <IconResolver name={iconName} className={`${iconCls} text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] relative z-10`} />
    </div>
  );
}
