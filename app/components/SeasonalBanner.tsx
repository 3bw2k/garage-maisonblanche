'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Closure, addDays, genevaNow, longDate, reopeningDate, upcomingClosures, weekDay } from '@/lib/closures';
import { businessHours } from '@/lib/hoursData';

/** « vendredi 25 décembre », « les 31 décembre et 1er janvier », « demain et vendredi 1er janvier » */
function daysLabel(period: Closure[], today: string) {
    const days = period.flatMap(({ from, to }) => (from === to ? [from] : [from, to]));
    const tomorrow = addDays(today, 1);
    if (days.length === 1) {
        return days[0] === tomorrow ? `demain, ${longDate(days[0])}` : longDate(days[0]);
    }
    if (days[0] === tomorrow) {
        return ['demain', ...days.slice(1).map(longDate)].join(' et ');
    }
    // sans le nom du jour, pour tenir sur une ligne de mobile
    return `les ${days.map((day) => longDate(day).replace(/^\S+ /, '')).join(' et ')}`;
}

/** « lundi 4 janvier à 7h30 » */
function comeBack(closure: Closure) {
    const date = reopeningDate(closure);
    const { start } = businessHours[(weekDay(date) + 6) % 7].slots[0];
    return `${longDate(date)} à ${start.replace(/^0/, '').replace(':', 'h')}`;
}

/** Le message du jour. */
function message(period: Closure[], today: string): [string, string?] {
    const current = period.find((c) => today >= c.from && today < reopeningDate(c));
    const next = period.filter((c) => c.from > today);

    if (current) {
        return [
            // sans le mois, pour tenir sur une ligne de mobile
            `${current.greeting ?? ''} De retour ${comeBack(current).replace(/ (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/, '')}`.trim(),
            next.length ? `Aussi fermé ${daysLabel(next, today)}` : undefined,
        ];
    }

    const [first, ...rest] = next;
    return [
        `Fermé ${daysLabel([first], today)}`,
        rest.length ? `Puis ${daysLabel(rest, today)}` : `De retour ${comeBack(first)}`,
    ];
}

/** Deux lignes sur mobile, une seule sur grand écran. */
function ClosureStrip({ period }: { period: Closure[] }) {
    const [main, detail] = message(period, genevaNow().date);
    return (
        <div className="max-w-7xl mx-auto px-3 py-2 lg:py-2.5 flex flex-col lg:flex-row items-center justify-center lg:gap-3 text-center">
            <p className="text-sm font-bold">{main}</p>
            {detail && <p className="text-xs lg:text-sm text-blue-100">{detail}</p>}
        </div>
    );
}

export default function SeasonalBanner({ spacer = false }: { spacer?: boolean }) {
    // La date du jour n'est connue que dans le navigateur (pages préparées à l'avance).
    const [period, setPeriod] = useState<Closure[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => setPeriod(upcomingClosures()), 80);
        return () => clearTimeout(timer);
    }, []);

    if (!period.length) return null;

    // Copie invisible : réserve la hauteur de la bande sous le menu fixe.
    if (spacer) {
        return <div className="invisible border-t" aria-hidden="true"><ClosureStrip period={period} /></div>;
    }

    return (
        <motion.aside
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden bg-[#303F9F] text-white relative z-50 select-none"
            aria-label="Fermeture du garage"
        >
            <ClosureStrip period={period} />
        </motion.aside>
    );
}
