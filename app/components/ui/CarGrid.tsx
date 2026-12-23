import { Car } from '@/lib/data';
import CarCard from '@/app/components/ui/CarCard';

/** Grille des véhicules. priorityCount : nombre de photos chargées en premier. */
export default function CarGrid({ cars, priorityCount }: { cars: Car[]; priorityCount: number }) {
    return (
        <div className="flex flex-wrap justify-center gap-8">
            {cars.map((car, index) => (
                <div key={car.id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm">
                    <CarCard car={car} priority={index < priorityCount} />
                </div>
            ))}
        </div>
    );
}
