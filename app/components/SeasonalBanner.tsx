'use client';

import { useEffect, useState } from 'react';
import { closureMessage, closures, genevaNow } from '@/lib/closures';

export default function SeasonalBanner({ spacer = false }: { spacer?: boolean }) {
    // La date du jour n'est connue que dans le navigateur (pages préparées à l'avance).
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(closures.some((c) => c.to >= genevaNow().date)), 80);
        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    // spacer : copie invisible qui réserve la hauteur de la bannière sous le menu fixe.
    return (
        <p
            className={`bg-[#303F9F] text-white text-sm font-semibold text-center px-3 py-2.5 ${spacer ? 'invisible' : ''}`}
            aria-hidden={spacer || undefined}
        >
            {closureMessage}
        </p>
    );
}
