'use client';

import { useState } from 'react';
import { Car } from '@/lib/data';
import CarImage from '@/app/components/ui/CarImage';
import Button from '@/app/components/ui/Button';
import Card from '@/app/components/ui/Card';
import CheckItem from '@/app/components/ui/CheckItem';
import Container from '@/app/components/ui/Container';
import { FuelIcon, GearboxIcon, MileageIcon, MobileIcon, PhoneIcon } from '@/app/components/ui/icons';

export default function CarDetailContent({ car }: { car: Car }) {
    const [selectedImage, setSelectedImage] = useState(car.images[0] || '');

    const keyInfo = [
        { icon: MileageIcon, label: 'Kilométrage', value: `${car.mileage.toLocaleString('fr-CH').replace(/\s/g, "'")} km` },
        { icon: FuelIcon, label: 'Carburant', value: car.fuelType },
        { icon: GearboxIcon, label: 'Transmission', value: car.transmission },
    ];

    const specs = car.specifications && [
        { label: 'Moteur', value: car.specifications.engine },
        { label: 'Puissance', value: car.specifications.power },
        { label: 'Consommation', value: car.specifications.consumption },
        { label: 'Émissions CO₂', value: car.specifications.co2 },
        { label: 'Couleur', value: car.specifications.color },
        { label: 'Places', value: `${car.specifications.seats} places` },
        { label: 'Mise en circulation', value: car.specifications.registration },
        { label: 'Certificat de conformité', value: car.features?.includes('Certificat de conformité européen (COC)') && 'COC Europe disponible' },
    ].filter(({ value }) => value);

    return (
        <div className="min-h-screen bg-gray-50">
            <Container className="py-8 mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
                    {/* Images Section */}
                    <div>
                        {/* Main Image */}
                        <Card variant="raised" className="overflow-hidden mb-4">
                            <CarImage
                                src={selectedImage || car.images[0]}
                                alt={`${car.brand} ${car.model} - Véhicule d'occasion au Garage Maison-Blanche à Chancy`}
                                className="w-full aspect-[4/3] object-cover"
                                fill={true}
                                priority={true}
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </Card>
                        {/* Thumbnails */}
                        {car.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {car.images.map((img, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedImage(img)}
                                        className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ${(selectedImage === img || (!selectedImage && index === 0))
                                            ? 'border-blue-600 opacity-100 ring-2 ring-blue-100'
                                            : 'border-transparent opacity-70 hover:opacity-100'
                                            }`}
                                    >
                                        <CarImage
                                            src={img}
                                            alt={`${car.brand} ${car.model} vue ${index + 1}`}
                                            className="w-full aspect-[4/3] object-cover"
                                            fill={true}
                                            sizes="(max-width: 1024px) 25vw, 15vw"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Car Details Section */}
                    <div>
                        <Card variant="raised" className="p-5 sm:p-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {car.brand} {car.model} ({car.year})
                            </h1>

                            <div className="text-3xl font-bold text-brand mb-6">
                                {car.price.toLocaleString('fr-CH').replace(/\s/g, "'")}&nbsp;CHF
                            </div>

                            {/* Key Information */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                                {keyInfo.map(({ icon: Icon, label, value }) => (
                                    <div key={label} className="text-center px-1 py-3 sm:p-4 bg-gray-50 rounded-lg">
                                        <Icon className="w-6 h-6 mx-auto mt-1 mb-3 text-gray-500" />
                                        <div className="text-xs sm:text-sm text-gray-600">{label}</div>
                                        <div className="text-sm font-medium text-gray-900">{value}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Description */}
                            <div className="mb-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
                                <p className="text-gray-600 leading-relaxed">{car.description}</p>
                            </div>

                            {/* Encart Partenaire Pneus-Online */}
                            {car.features?.includes('Pneus neufs') && (
                                <div className="mb-6 p-5 bg-gray-50 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-brand mb-1">
                                            Pneus Neufs & Entretien
                                        </h4>
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            Ce véhicule est équipé de pneus neufs installés pour la vente, en collaboration avec notre partenaire officiel.
                                        </p>
                                    </div>
                                    <a
                                        href="https://www.pneus-online-suisse.ch"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-shrink-0 bg-white p-2.5 rounded-lg border border-gray-150 transition-all duration-300 hover:scale-[1.05]"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src="https://cdn-img1.pneus-online.com/pol/logo_fr.png"
                                            alt="Pneus Online Suisse"
                                            className="h-8 md:h-9 object-contain"
                                        />
                                    </a>
                                </div>
                            )}

                            {/* Contact Buttons */}
                            <div className="flex flex-col gap-4 mb-6">
                                <Button
                                    href={`mailto:atelier@garage-maisonblanche.ch?subject=${encodeURIComponent(`${car.brand} ${car.model} (${car.year})`)}`}
                                    size="md"
                                    className="w-full"
                                >
                                    Écrire au sujet de cette voiture
                                </Button>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <Button
                                        href={`tel:+41227560404`}
                                        variant="outlined"
                                        size="md"
                                        className="w-full justify-center !px-2 !text-sm whitespace-nowrap"
                                        icon={<PhoneIcon />}
                                    >
                                        Garage : +41 22 756 04 04
                                    </Button>
                                    <Button
                                        href={`tel:+41793601347`}
                                        variant="outlined"
                                        size="md"
                                        className="w-full justify-center !px-2 !text-sm whitespace-nowrap"
                                        icon={<MobileIcon />}
                                    >
                                        Mobile : +41 79 360 13 47
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                {specs && (
                    <Card variant="raised" className="p-8 mt-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Caractéristiques techniques</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {specs.map(({ label, value }) => (
                                <div key={label}>
                                    <h3 className="font-semibold text-gray-900 mb-2">{label}</h3>
                                    <p className="text-gray-600">{value}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {car.features && car.features.length > 0 && (
                    <Card variant="raised" className="p-8 mt-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Équipements</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {car.features.map((feature) => <CheckItem key={feature}>{feature}</CheckItem>)}
                        </div>
                    </Card>
                )}
            </Container>
        </div>
    );
}
