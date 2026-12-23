import Image from 'next/image';
import Container from '@/app/components/ui/Container';

const features = [
    { title: 'Service Rapide', text: "Intervention efficace pour minimiser votre temps d'attente" },
    { title: 'Diagnostic Précis', text: 'Technologies avancées pour identifier rapidement les problèmes' },
    { title: 'Prix Transparents', text: 'Devis détaillé et sans surprise pour tous nos services' },
    { title: 'Relation Client', text: "Accompagnement personnalisé et conseils d'expert" },
];

const photoNotes = [
    { title: 'Équipement Professionnel', text: 'Outils de diagnostic dernière génération pour une précision optimale', position: '-top-4 -left-4' },
    { title: 'Expertise Toutes Marques', text: "Plus de 25 ans d'expérience dans la réparation automobile", position: '-bottom-4 -right-4' },
];

export default function AboutSection() {
    return (
        <section className="py-16">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
                            <Image
                                src="/photoGarageProche.jpg"
                                alt="Garage Maison-Blanche atelier"
                                width={600}
                                height={600}
                                className="w-full h-112 object-cover"
                                quality={80}
                            />
                        </div>
                        {photoNotes.map(({ title, text, position }) => (
                            <div key={title} className={`absolute ${position} bg-brand rounded-xl shadow-lg p-4 max-w-xs`}>
                                <h4 className="font-bold text-white text-sm mb-1">{title}</h4>
                                <p className="text-xs text-gray-100">{text}</p>
                            </div>
                        ))}
                    </div>

                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Expert en maintenance automobile depuis 1997
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Au Garage Maison-Blanche, nous combinons expertise traditionnelle et technologies modernes
                            pour offrir un service de qualité supérieure. Notre équipe qualifiée prend soin de votre
                            véhicule avec la même attention que vous y portez.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {features.map(({ title, text }) => (
                                <div key={title}>
                                    <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
                                    <p className="text-sm text-gray-600">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
