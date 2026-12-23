import Image from 'next/image';
import Button from '@/app/components/ui/Button';
import Card from '@/app/components/ui/Card';
import CheckItem from '@/app/components/ui/CheckItem';
import Container from '@/app/components/ui/Container';
import SectionTitle from '@/app/components/ui/SectionTitle';

const points = ['Garantie constructeur préservée', 'Pièces de qualité d’origine', 'Entretien et réparation toutes marques'];

export default function CarXpertSection() {
    return (
        <section className="pb-24 overflow-hidden">
            <Container>
                <SectionTitle
                    title={
                        <>
                            Membre du réseau
                            <span className="flex justify-center mt-6">
                                <Image
                                    src="/partners/carxpert-garages.png"
                                    alt="Logo carXpert"
                                    width={300}
                                    height={120}
                                    className="object-contain"
                                />
                            </span>
                        </>
                    }
                    description="Rejoignez un réseau d'excellence avec plus de 350 ateliers en Suisse, garantissant qualité et expertise pour votre véhicule."
                    className="mb-20"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <Card variant="panel" className="p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Pourquoi choisir carXpert ?</h3>

                        <div className="grid grid-cols-2 gap-6 text-center">
                            <div>
                                <div className="text-3xl font-bold text-brand mb-2">350+</div>
                                <div className="text-sm text-gray-600">Ateliers en Suisse</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-500 mb-2">24 mois</div>
                                <div className="text-sm text-gray-600">De garantie sur les travaux</div>
                            </div>
                        </div>

                        <ul className="mt-8 space-y-3">
                            {points.map((point) => <li key={point}><CheckItem>{point}</CheckItem></li>)}
                        </ul>

                        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                            <Button href="https://www.carxpert.ch/fr/faq" target="_blank" size="md" flat className="flex-1">
                                FAQ carXpert
                            </Button>
                            <Button href="#partenaires" variant="outlined" size="md" flat className="flex-1">
                                Nos partenaires
                            </Button>
                        </div>
                    </Card>

                    <div className="relative">
                        <div className="relative w-full h-[620px] bg-linear-to-br from-blue-100 via-white to-green-100 rounded-3xl overflow-hidden shadow-lg">
                            <Image
                                src="/partners/carxpert.jpg"
                                alt="Logo carXpert"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>

                        <div className="absolute -top-4 -left-4 bg-brand rounded-2xl px-4 py-2 shadow-lg flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm font-medium text-white">Certifié</span>
                        </div>

                        <div className="absolute -bottom-4 -right-4 bg-brand text-white rounded-2xl px-4 py-2 shadow-lg flex items-center space-x-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm font-medium">Qualité</span>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
