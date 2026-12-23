import Link from 'next/link';

interface ButtonProps {
    children: React.ReactNode;
    href?: string;
    target?: string;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    variant?: 'primary' | 'secondary' | 'outlined' | 'glass';
    size?: 'sm' | 'md' | 'lg';
    /** Sans ombre, zoom ni reflet. */
    flat?: boolean;
    showArrow?: boolean;
    icon?: React.ReactNode;
    /** 'span' quand le bouton est déjà dans un lien. */
    as?: 'span';
    className?: string;
}

const base = 'group relative font-semibold rounded-xl overflow-hidden cursor-pointer inline-flex items-center justify-center';

const effects = {
    flat: 'transition-colors',
    raised: 'shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300',
};

const variants = {
    primary: 'bg-brand text-white',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700',
    outlined: 'bg-transparent border-2 border-brand text-brand hover:bg-brand hover:text-white',
    glass: 'bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white',
};

const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
};

export default function Button({
    children,
    href,
    target,
    onClick,
    type = 'button',
    disabled = false,
    variant = 'primary',
    size = 'lg',
    flat = false,
    showArrow = false,
    icon,
    as,
    className = '',
}: ButtonProps) {
    const classes = [
        base,
        flat ? effects.flat : effects.raised,
        variants[variant],
        flat && variant === 'primary' && 'hover:bg-brand-dark',
        sizes[size],
        disabled && 'opacity-50 pointer-events-none',
        className,
    ].filter(Boolean).join(' ');

    const content = (
        <>
            <span className="relative z-10 flex items-center">
                {icon && <span className="mr-2">{icon}</span>}
                <span>{children}</span>
                {showArrow && (
                    <svg className="w-5 h-5 ml-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                )}
            </span>
            {/* Reflet au survol */}
            {!flat && <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />}
        </>
    );

    if (as === 'span') return <span className={classes}>{content}</span>;

    if (href && !disabled) {
        const props = { href, target, onClick, className: classes, rel: target === '_blank' ? 'noopener noreferrer' : undefined };
        // Link sert aux pages du site ; tel:, mailto:, #ancre, /api et sites externes passent par <a>.
        const isPage = href.startsWith('/') && !href.startsWith('/api/');
        return isPage ? <Link {...props}>{content}</Link> : <a {...props}>{content}</a>;
    }

    return (
        <button type={type} className={classes} onClick={onClick} disabled={disabled}>
            {content}
        </button>
    );
}
