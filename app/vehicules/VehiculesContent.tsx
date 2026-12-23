import { carsData } from '@/lib/data';
import Button from '@/app/components/ui/Button';
import CarGrid from '@/app/components/ui/CarGrid';
import Card from '@/app/components/ui/Card';
import Container from '@/app/components/ui/Container';
import SectionTitle from '@/app/components/ui/SectionTitle';
import { PhoneIcon } from '@/app/components/ui/icons';

export default function VehiculesContent() {
    if (carsData.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Container className="pt-32 pb-16">
                    <Card className="px-8 py-16 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Aucun véhicule disponible en ligne</h2>
                        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                            Actuellement, nous n&apos;avons pas de véhicules à proposer sur notre site.
                            N&apos;hésitez pas à nous contacter directement pour connaître nos disponibilités à venir.
                        </p>
                        <Button href="/contact" size="md">Nous contacter</Button>
                    </Card>
                </Container>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Container className="pt-32 pb-16">
                <SectionTitle
                    as="h1"
                    title="Véhicules d'occasion à Chancy"
                    description="Découvrez notre sélection de véhicules d'occasion de qualité, inspectés et garantis par le Garage Maison-Blanche"
                    className="mb-16"
                />

                <CarGrid cars={carsData} priorityCount={6} />

                <div className="text-center mt-16 py-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Intéressé par un véhicule ?</h2>
                    <p className="text-gray-600 mb-6">Contactez-nous pour plus d&apos;informations ou pour organiser un essai</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/contact" size="md">Nous contacter</Button>
                        <Button href="tel:+41227560404" variant="outlined" size="md" icon={<PhoneIcon />}>
                            +41 22 756 04 04
                        </Button>
                    </div>
                </div>
            </Container>
        </div>
    );
}
