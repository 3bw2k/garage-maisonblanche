interface SectionTitleProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    as?: 'h1' | 'h2';
    size?: 'sm' | 'md' | 'lg';
    /** Marge sous le titre. */
    className?: string;
}

const sizes = {
    sm: { title: 'text-4xl', gap: 'mb-4', description: 'max-w-2xl' },
    md: { title: 'text-4xl md:text-5xl', gap: 'mb-6', description: 'max-w-3xl' },
    lg: { title: 'text-4xl md:text-6xl', gap: 'mb-6', description: 'max-w-3xl' },
};

export default function SectionTitle({ title, description, as: Heading = 'h2', size = 'md', className = '' }: SectionTitleProps) {
    const s = sizes[size];
    return (
        <div className={`text-center ${className}`}>
            <Heading className={`${s.title} font-bold text-gray-900 ${description ? s.gap : ''}`}>{title}</Heading>
            {description && <p className={`text-xl text-gray-600 ${s.description} mx-auto leading-relaxed`}>{description}</p>}
        </div>
    );
}
