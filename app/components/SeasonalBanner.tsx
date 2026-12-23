'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { addDays, Closure, genevaNow, reopeningDate, shortDate, upcomingClosures } from '@/lib/closures';

/** Un jour par colonne. Une longue fermeture (vacances) tient en une seule colonne. */
function closedDays(period: Closure[], today: string) {
    return period.flatMap(({ from, to }) => {
        if (to > addDays(from, 2)) return [`${shortDate(from)} – ${shortDate(to)}`];
        const days: string[] = [];
        for (let day = from > today ? from : today; day <= to; day = addDays(day, 1)) days.push(shortDate(day));
        return days;
    });
}

/** Même format que la station : petit écran, titre puis colonnes ; grand écran, une seule ligne. */
function ClosureStrip({ period }: { period: Closure[] }) {
    const holidays = ['12', '01'].includes(period[0].from.slice(5, 7));
    const columns = closedDays(period, genevaNow().date).map((day) => ({ label: day, value: 'Fermé' }));
    // Il ne reste qu'une fermeture : on annonce la reprise.
    if (period.length === 1) columns.push({ label: 'Reprise', value: shortDate(reopeningDate(period[0])) });

    return (
        <div className="max-w-7xl mx-auto px-3 py-2 lg:py-2.5 flex flex-col lg:flex-row items-center justify-center gap-1 lg:gap-8">
            <p className="font-bold text-xs lg:text-sm">{holidays ? 'Horaires des fêtes au garage' : 'Fermeture du garage'}</p>
            <ul className="flex justify-center">
                {columns.map(({ label, value }) => (
                    <li key={label} className="flex flex-col lg:flex-row items-center lg:gap-2 px-3 min-[360px]:px-4 lg:px-6 whitespace-nowrap">
                        <span className="text-xs lg:text-sm text-blue-100">{label}</span>
                        <span className="text-sm font-bold text-white">{value}</span>
                    </li>
                ))}
            </ul>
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
