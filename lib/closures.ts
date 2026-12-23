/**
 * FERMETURES DU GARAGE (fêtes, vacances)
 *
 * La bande d'annonce sous le menu et le statut « Ouvert / Fermé » lisent cette liste.
 * Dates au format AAAA-MM-JJ, à l'heure de Genève. Une période passée disparaît toute seule.
 * Exemple : { from: '2027-07-26', to: '2027-08-08' }   (premier et dernier jour fermés)
 */
export interface Closure {
    from: string;
    to: string;
    /** Mot affiché pendant la fermeture. */
    greeting?: string;
}

export const closures: Closure[] = [
    { from: '2026-12-25', to: '2026-12-25', greeting: 'Joyeux Noël !' },
    { from: '2026-12-31', to: '2027-01-01', greeting: 'Bonne année !' },
];

/** Date et heure à Genève, quel que soit le fuseau du visiteur. */
export function genevaNow(now: Date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Zurich', hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    }).formatToParts(now);
    const part = (type: string) => parts.find((p) => p.type === type)!.value;
    return {
        date: `${part('year')}-${part('month')}-${part('day')}`,
        minutes: Number(part('hour')) * 60 + Number(part('minute')),
    };
}

export function addDays(date: string, days: number): string {
    const d = new Date(`${date}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
}

/** 0 = dimanche … 6 = samedi */
export const weekDay = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

export const isClosureDay = (date: string) => closures.some((c) => date >= c.from && date <= c.to);

/** La fermeture en cours (jusqu'à la reprise) ou la prochaine, avec celles qui la suivent à une semaine près (fêtes). */
export function upcomingClosures(today: string = genevaNow().date): Closure[] {
    const group: Closure[] = [];
    for (const closure of closures.filter((c) => reopeningDate(c) > today)) {
        const last = group[group.length - 1];
        if (last && closure.from > addDays(last.to, 7)) break;
        group.push(closure);
    }
    return group;
}

/** Premier jour ouvrable après la fermeture. */
export function reopeningDate({ to }: Closure): string {
    let date = addDays(to, 1);
    while ([0, 6].includes(weekDay(date)) || isClosureDay(date)) date = addDays(date, 1);
    return date;
}

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('fr-CH', { timeZone: 'UTC', ...options }).format(new Date(`${date}T12:00:00Z`));

/** « 24 déc. » */
export const shortDate = (date: string) => format(date, { day: 'numeric', month: 'short' }).replace(/^1 /, '1er ');

/** « lundi 4 janvier » */
export const longDate = (date: string) => format(date, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/ 1 /, ' 1er ');
