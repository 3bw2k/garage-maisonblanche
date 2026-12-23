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

/** « 07:30 » → « 7h30 », « 18:00 » → « 18h » */
const hourLabel = (time: string) => time.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');

/** Garage ouvert (jusqu'à quand) ou prochaine ouverture, à l'heure de Genève, fermetures comprises. */
export function garageStatus(now: Date = new Date()): { isOpen: boolean; label: string } {
  const { date: today, minutes } = genevaNow(now);
  const toMinutes = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };
  // businessHours commence le lundi
  const hoursOf = (date: string) => businessHours[(weekDay(date) + 6) % 7];
  // La pause de midi n'est pas annoncée : la journée va de la première ouverture à la dernière fermeture.
  const dayOf = (date: string) => {
    const slots = isClosureDay(date) ? [] : hoursOf(date).slots;
    return slots.length ? { start: slots[0].start, end: slots[slots.length - 1].end } : null;
  };

  const day = dayOf(today);
  if (day && minutes < toMinutes(day.start)) return { isOpen: false, label: `Le garage ouvre à ${hourLabel(day.start)}` };
  if (day && minutes < toMinutes(day.end)) return { isOpen: true, label: `Ouvert jusqu’à ${hourLabel(day.end)}` };

  for (let i = 1; i <= 60; i++) {
    const date = addDays(today, i);
    const next = dayOf(date);
    if (next) {
      const when = i === 1 ? 'demain' : i < 7 ? hoursOf(date).day : `le ${shortDate(date)}`;
      return { isOpen: false, label: `Le garage ouvre ${when} à ${hourLabel(next.start)}` };
    }
  }

  return { isOpen: false, label: '' };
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
