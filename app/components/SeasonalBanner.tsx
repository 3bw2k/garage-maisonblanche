'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Closure, longDate, reopeningDate, shortDate, upcomingClosures } from '@/lib/closures';

/** « Fermé du 31 déc. au 1er janv. » ou, pour plusieurs périodes, « Fermé les 25 déc., 31 déc. et 1er janv. » */
function closedLabel(period: Closure[]) {
    const [first] = period;
    if (period.length === 1) {
        return first.from === first.to ? `Fermé le ${shortDate(first.from)}` : `Fermé du ${shortDate(first.from)} au ${shortDate(first.to)}`;
    }
    const days = period.flatMap(({ from, to }) => (from === to ? [shortDate(from)] : [shortDate(from), shortDate(to)]));
    return `Fermé les ${days.slice(0, -1).join(', ')} et ${days[days.length - 1]}`;
}

/** Deux lignes sur mobile, une seule sur grand écran. */
function ClosureStrip({ period }: { period: Closure[] }) {
    return (
        <div className="max-w-7xl mx-auto px-3 py-2 lg:py-2.5 flex flex-col lg:flex-row items-center justify-center lg:gap-3 text-center">
            <p className="text-sm font-bold">{closedLabel(period)}</p>
            <p className="text-xs lg:text-sm text-blue-100">
                {period.length > 1 ? 'Ouvert les autres jours de semaine' : `Reprise ${longDate(reopeningDate(period[0]))}`}
            </p>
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
