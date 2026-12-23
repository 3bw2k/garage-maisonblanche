import Link from 'next/link';
import { Car } from '@/lib/data';
import Button from '@/app/components/ui/Button';
import CarImage from '@/app/components/ui/CarImage';
import Card from '@/app/components/ui/Card';
import { FuelIcon, GearboxIcon, MileageIcon } from '@/app/components/ui/icons';

export default function CarCard({ car, priority = false }: { car: Car; priority?: boolean }) {
    const specs = [
        { icon: MileageIcon, label: 'Kilométrage', value: `${car.mileage.toLocaleString('fr-CH').replace(/\s/g, "'")} km` },
        { icon: FuelIcon, label: 'Carburant', value: car.fuelType },
        { icon: GearboxIcon, label: 'Transmission', value: car.transmission },
    ];

    return (
        <Link href={`/vehicules/${car.id}`}>
            <Card variant="raised" className="overflow-hidden transition-all duration-500 transform hover:scale-[1.02] relative h-full flex flex-col">
                <div className="absolute top-4 left-4 bg-green-700 text-white px-3 py-1 rounded-full text-xs font-medium z-10">
                    Disponible
                </div>

                <div className="relative h-56 bg-gray-200 overflow-hidden">
                    <CarImage
                        src={car.images[0]}
                        alt={`${car.brand} ${car.model}`}
                        className="h-full w-full object-cover"
                        fill={true}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={priority}
                    />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">{car.brand} {car.model}</h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{car.year}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-6 w-full">
                        {specs.map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex flex-col items-center text-center">
                                <Icon className="w-6 h-6 text-gray-500 mb-2" />
                                <div className="text-xs text-gray-500 mb-1">{label}</div>
                                <div className="text-sm font-medium text-gray-900">{value}</div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-gray-900">
                            {car.price.toLocaleString('fr-CH').replace(/\s/g, "'")}&nbsp;CHF
                        </div>
                        <Button as="span" size="sm">Voir détails</Button>
                    </div>
                </div>
            </Card>
        </Link>
    );
}
