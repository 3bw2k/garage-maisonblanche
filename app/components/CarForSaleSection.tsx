'use client';

import { carsData } from '@/lib/data';
import CarCard from '@/app/components/ui/CarCard';
import ModernButton from '@/app/components/ui/ModernButton';

export default function CarForSaleSection() {
    // Afficher seulement les 3 premiers véhicules sur la page d'accueil
    const featuredCars = carsData.slice(0, 3);

    return (
        <section className="">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header moderne avec badge */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Découvrez nos véhicules
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Une sélection rigoureuse de véhicules d&apos;occasion garantis et entretenus par nos soins
                    </p>
                </div>

                {/* Cars Grid avec design premium */}
                {featuredCars.length > 0 ? (
                    <>
                        <div className="flex flex-wrap justify-center gap-8 mb-12">
                            {featuredCars.map((car, index) => (
                                <div key={car.id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm">
                                    <CarCard
                                        car={car}
                                        priority={index < 2}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Call to Action amélioré */}
                        <div className="text-center">
                            <ModernButton href="/vehicules" size="lg">
                                Voir tous nos véhicules
                            </ModernButton>
                            <p className="text-sm text-gray-500 mt-4">
                                {carsData.length} véhicule{carsData.length > 1 ? 's' : ''} disponible{carsData.length > 1 ? 's' : ''}
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl">
                        <p className="text-xl text-gray-600 mb-6">
                            Nous n&apos;avons pas de véhicules affichés en ligne pour le moment.
                        </p>
                        <ModernButton href="/contact" size="lg">
                            Contactez-nous
                        </ModernButton>
                    </div>
                )}
            </div>
        </section>
    );
}