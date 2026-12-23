import { carsData } from '@/lib/data';
import Button from '@/app/components/ui/Button';
import CarGrid from '@/app/components/ui/CarGrid';
import Container from '@/app/components/ui/Container';
import SectionTitle from '@/app/components/ui/SectionTitle';

export default function CarForSaleSection() {
    // Seulement les 3 premiers véhicules sur la page d'accueil
    const featuredCars = carsData.slice(0, 3);

    return (
        <section>
            <Container>
                <SectionTitle
                    title="Découvrez nos véhicules"
                    description="Une sélection rigoureuse de véhicules d'occasion garantis et entretenus par nos soins"
                    className="mb-16"
                />

                {featuredCars.length > 0 ? (
                    <>
                        <CarGrid cars={featuredCars} priorityCount={2} />
                        <div className="text-center mt-12">
                            <Button href="/vehicules" showArrow>
                                Voir tous nos véhicules
                            </Button>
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
                        <Button href="/contact" showArrow>
                            Contactez-nous
                        </Button>
                    </div>
                )}
            </Container>
        </section>
    );
}
