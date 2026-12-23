interface CheckItemProps {
    children: React.ReactNode;
    /** solid : pastille verte. soft : pastille vert clair. plain : coche seule. */
    variant?: 'solid' | 'soft' | 'plain';
}

const check = 'M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z';

function Mark({ className }: { className: string }) {
    return (
        <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d={check} clipRule="evenodd" />
        </svg>
    );
}

/** Ligne avec une coche verte. */
export default function CheckItem({ children, variant = 'solid' }: CheckItemProps) {
    if (variant === 'plain') {
        return <div className="flex items-center space-x-2"><Mark className="w-5 h-5 text-green-500" /><span>{children}</span></div>;
    }
    if (variant === 'soft') {
        return (
            <div className="flex items-start space-x-3">
                <span className="w-6 h-6 shrink-0 mt-0.5 bg-green-100 rounded-full flex items-center justify-center"><Mark className="w-4 h-4 text-green-600" /></span>
                <p className="text-gray-700 leading-relaxed">{children}</p>
            </div>
        );
    }
    return (
        <div className="flex items-center gap-3 text-gray-700">
            <span className="w-5 h-5 shrink-0 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
            </span>
            <span>{children}</span>
        </div>
    );
}
