'use client'
import { useSyncExternalStore } from 'react';
import { garageStatus } from '@/lib/hoursData';

/* Garage ouvert (point vert) ou prochaine ouverture. Même présentation que sur le site de la station. */

const everyHalfMinute = (refresh: () => void) => {
  const timer = setInterval(refresh, 30_000);
  return () => clearInterval(timer);
};

export default function OpenStatus() {
  // Rien à la préparation de la page : l'heure est celle de la visite. La ligne est réservée pour ne rien décaler.
  const label = useSyncExternalStore(everyHalfMinute, () => garageStatus().label, () => '');
  const open = label.startsWith('Ouvert');

  return (
    <span className="flex h-4 items-center gap-1.5 whitespace-nowrap text-xs font-normal text-gray-600">
      {open && <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-green-500 animate-pulse" />}
      {label}
    </span>
  );
}
