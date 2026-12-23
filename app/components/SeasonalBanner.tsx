'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Closure, longDate, reopeningDate, shortDate, upcomingClosure } from '@/lib/closures';

/** Deux lignes sur mobile, une seule sur grand écran. */
function ClosureStrip({ closure }: { closure: Closure }) {
    return (
        <div className="max-w-7xl mx-auto px-3 py-2 lg:py-2.5 flex flex-col lg:flex-row items-center justify-center lg:gap-3 text-center">
            <p className="text-sm font-bold">Fermé du {shortDate(closure.from)} au {shortDate(closure.to)}</p>
            <p className="text-xs lg:text-sm text-blue-100">Reprise {longDate(reopeningDate(closure))}</p>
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
            className="overflow-hidden bg-[#303F9F] text-white relative z-50 select-none"
            aria-label="Fermeture du garage"
        >
            <ClosureStrip closure={closure} />
        </motion.aside>
    );
}
