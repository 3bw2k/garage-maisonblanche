'use client'
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '@/lib/reviewsData';
import Card from '@/app/components/ui/Card';
import Container from '@/app/components/ui/Container';
import SectionTitle from '@/app/components/ui/SectionTitle';
import { ExternalLinkIcon, StarIcon } from '@/app/components/ui/icons';

type Review = (typeof reviews)[number];

function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex mb-4">
            {Array.from({ length: 5 }, (_, i) => {
                const fill = Math.min(Math.max(rating - i, 0), 1);
                return (
                    <span key={i} className="relative w-4 h-4">
                        <StarIcon className="absolute w-4 h-4 text-gray-300" />
                        {/* Demi-étoile : la moitié droite est masquée */}
                        {fill > 0 && (
                            <span className="absolute inset-0" style={fill < 1 ? { clipPath: 'inset(0 50% 0 0)' } : undefined}>
                                <StarIcon className="w-4 h-4 text-yellow-400" />
                            </span>
                        )}
                    </span>
                );
            })}
        </div>
    );
}

function ReviewCard({ review }: { review: Review }) {
    return (
        <Card variant="raised" className="p-6 md:p-8 h-full flex flex-col hover:shadow-2xl transition-all duration-300 transform md:hover:-translate-y-2">
            <div className="bg-blue-100 text-brand text-xs font-medium px-3 py-1 rounded-full mb-4 self-start">
                {review.service}
            </div>
            <Stars rating={review.rating} />
            <div className="relative mb-6 grow">
                <div className="absolute -top-2 -left-2 text-4xl text-brand opacity-20">&ldquo;</div>
                <p className="text-gray-700 leading-relaxed italic relative z-10">{review.text}</p>
            </div>
            <div className="flex items-center pt-4 border-t border-gray-100">
                <div className="md:hidden w-10 h-10 bg-linear-to-br from-brand to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {review.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                    <p className="font-semibold text-gray-900">{review.author}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                </div>
            </div>
        </Card>
    );
}

export default function ClientReviewsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const move = (step: number) => setCurrentIndex((index) => (index + step + reviews.length) % reviews.length);

    const arrows = [
        { label: 'Avis précédent', step: -1, icon: ChevronLeft, position: 'left-0 -ml-4 lg:-ml-12' },
        { label: 'Avis suivant', step: 1, icon: ChevronRight, position: 'right-0 -mr-4 lg:-mr-12' },
    ];

    return (
        <section className="py-24 overflow-hidden">
            <Container>
                <SectionTitle
                    title="Ce que disent nos clients"
                    description="La satisfaction de nos clients est notre priorité. Découvrez leurs témoignages authentiques."
                    className="mb-20"
                />

                {/* Ordinateur : trois avis et les flèches */}
                <div className="relative hidden md:block">
                    {arrows.map(({ label, step, icon: Icon, position }) => (
                        <button
                            key={label}
                            onClick={() => move(step)}
                            className={`absolute ${position} top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white hover:bg-brand text-brand hover:text-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 transform hover:scale-110 cursor-pointer`}
                            aria-label={label}
                        >
                            <Icon className="w-6 h-6" />
                        </button>
                    ))}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                        {reviews.slice(currentIndex, currentIndex + 3).map((review, index) => (
                            <ReviewCard key={`${currentIndex}-${index}`} review={review} />
                        ))}
                    </div>
                </div>

                {/* Téléphone : un seul avis */}
                <div className="md:hidden">
                    <ReviewCard review={reviews[currentIndex]} />
                </div>

                <div className="text-center mt-16">
                    <p className="text-gray-600 mb-4">Vous aussi, partagez votre expérience</p>
                    <a
                        href="https://www.google.com/search?q=garage+maison-blanche+avis"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-brand hover:text-brand-dark font-medium transition-colors"
                    >
                        Laisser un avis sur Google
                        <ExternalLinkIcon />
                    </a>
                </div>
            </Container>
        </section>
    );
}
