interface CardProps {
    children: React.ReactNode;
    /** flat : fiche simple. raised : fiche avec ombre. panel : grand encart mis en avant. */
    variant?: 'flat' | 'raised' | 'panel';
    /** Avec un lien, toute la carte est cliquable. */
    href?: string;
    /** Marges intérieures, disposition… */
    className?: string;
}

const variants = {
    flat: 'rounded-2xl border border-gray-100 shadow-sm',
    raised: 'rounded-xl shadow-lg',
    panel: 'rounded-3xl border border-gray-100 shadow-2xl',
};

export default function Card({ children, variant = 'flat', href, className = 'p-6' }: CardProps) {
    const classes = `bg-white ${variants[variant]} ${className}`;

    if (href) {
        return <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{children}</a>;
    }
    return <div className={classes}>{children}</div>;
}
