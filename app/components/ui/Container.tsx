interface ContainerProps {
    children: React.ReactNode;
    size?: 'md' | 'lg';
    className?: string;
}

const sizes = { md: 'max-w-6xl', lg: 'max-w-7xl' };

/** Largeur maximale et marges latérales du contenu. */
export default function Container({ children, size = 'lg', className = '' }: ContainerProps) {
    return <div className={`${sizes[size]} mx-auto px-6 ${className}`}>{children}</div>;
}
