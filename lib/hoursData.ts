import { addDays, genevaNow, isClosureDay, shortDate, weekDay } from './closures';

export interface TimeSlot {
  start: string;
  end: string;
}

export interface DayHours {
  day: string;
  slots: TimeSlot[];
  isClosed: boolean;
}

export const businessHours: DayHours[] = [
  {
    day: 'lundi',
    slots: [
      { start: '07:30', end: '12:00' },
      { start: '13:30', end: '18:00' }
    ],
    isClosed: false
  },
  {
    day: 'mardi',
    slots: [
      { start: '07:30', end: '12:00' },
      { start: '13:30', end: '18:00' }
    ],
    isClosed: false
  },
  {
    day: 'mercredi',
    slots: [
      { start: '07:30', end: '12:00' },
      { start: '13:30', end: '18:00' }
    ],
    isClosed: false
  },
  {
    day: 'jeudi',
    slots: [
      { start: '07:30', end: '12:00' },
      { start: '13:30', end: '18:00' }
    ],
    isClosed: false
  },
  {
    day: 'vendredi',
    slots: [
      { start: '07:30', end: '12:00' },
      { start: '13:30', end: '17:00' }
    ],
    isClosed: false
  },
  {
    day: 'samedi',
    slots: [],
    isClosed: true
  },
  {
    day: 'dimanche',
    slots: [],
    isClosed: true
  }
];

// Fonction pour vérifier si le garage est ouvert maintenant (heure de Genève, fermetures comprises)
export function isGarageOpen(): { isOpen: boolean; status: string; nextOpening?: string } {
  const { date: today, minutes } = genevaNow();
  const toMinutes = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };
  // businessHours commence le lundi
  const hoursOf = (date: string) => businessHours[(weekDay(date) + 6) % 7];
  const slotsOf = (date: string) => (isClosureDay(date) ? [] : hoursOf(date).slots);

  const todaySlots = slotsOf(today);
  if (todaySlots.some((s) => minutes >= toMinutes(s.start) && minutes <= toMinutes(s.end))) {
    return { isOpen: true, status: 'Ouvert' };
  }

  const later = todaySlots.find((s) => minutes < toMinutes(s.start));
  if (later) {
    return { isOpen: false, status: 'Fermé', nextOpening: `Aujourd'hui ${later.start}` };
  }

  for (let i = 1; i <= 60; i++) {
    const date = addDays(today, i);
    const [first] = slotsOf(date);
    if (first) {
      const dayName = i === 1 ? 'Demain' : i < 7 ? hoursOf(date).day : `le ${shortDate(date)}`;
      return { isOpen: false, status: 'Fermé', nextOpening: `${dayName} ${first.start}` };
    }
  }

  return { isOpen: false, status: 'Fermé' };
}

// Fonction pour formater les horaires pour l'affichage
export function getFormattedHours() {
  const weekDays = businessHours.slice(0, 4); // Lun-Jeu
  const friday = businessHours[4]; // Vendredi
  
  return {
    weekDays: {
      label: 'Lun - Jeu',
      slots: weekDays[0].slots
    },
    friday: {
      label: 'Vendredi',
      slots: friday.slots
    },
    weekend: {
      label: 'Sam - Dim',
      status: 'Fermé'
    }
  };
}
