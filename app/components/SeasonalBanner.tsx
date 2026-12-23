'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Closure, reopeningDate, shortDate, upcomingClosure } from '@/lib/closures';

/** Même présentation que la bande des fêtes du site de la station. */
function ClosureStrip({ closure }: { closure: Closure }) {
    const columns = [
        { label: 'Fermé', value: `${shortDate(closure.from)} au ${shortDate(closure.to)}` },
        { label: 'Reprise', value: shortDate(reopeningDate(closure), true) },
    ];
    return (
        <div className="max-w-7xl mx-auto px-3 py-2 lg:py-2.5 flex flex-col lg:flex-row items-center justify-center gap-1 lg:gap-8">
            <p className="font-semibold text-orange-300 text-xs lg:text-sm">
                <span aria-hidden="true">🎄 </span>Fermeture du garage
            </p>
            <ul className="flex justify-center divide-x divide-white/25">
                {columns.map((column) => (
                    <li key={column.label} className="flex flex-col lg:flex-row items-center lg:gap-2 px-3 min-[360px]:px-4 lg:px-6 whitespace-nowrap">
                        <span className="text-xs lg:text-sm text-amber-100/90">{column.label}</span>
                        <span className="text-sm font-bold text-white">{column.value}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function SeasonalBanner({ spacer = false }: { spacer?: boolean }) {
    // La date du jour n'est connue que dans le navigateur (pages préparées à l'avance).
    const [closure, setClosure] = useState<Closure>();

    useEffect(() => {
        const timer = setTimeout(() => setClosure(upcomingClosure()), 80);
        return () => clearTimeout(timer);
    }, []);

    if (!closure) return null;

    // Copie invisible : réserve la hauteur de la bande sous le menu fixe.
    if (spacer) {
        return <div className="invisible border-t" aria-hidden="true"><ClosureStrip closure={closure} /></div>;
    }

    return (
        <motion.aside
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden bg-gradient-to-r from-stone-900 via-orange-950 to-stone-900 text-amber-100 border-t border-orange-500/25 shadow-md relative z-50 select-none"
            aria-label="Fermeture du garage"
        >
            <ClosureStrip closure={closure} />
        </motion.aside>
    );
}
