'use client'

import Image from 'next/image';
import { Zap, Disc, CircleDot, Layers, Car, Wind, ClipboardCheck, Droplets, Fan, Laptop, Battery, Activity, Repeat, Settings, Warehouse, Scan } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/app/components/ui/Button';
import Card from '@/app/components/ui/Card';
import CheckItem from '@/app/components/ui/CheckItem';
import Container from '@/app/components/ui/Container';
import SectionTitle from '@/app/components/ui/SectionTitle';

const services = [
    // Top 6 Featured Services
    { icon: ClipboardCheck, title: "Préparation expertise", featured: true, description: "Préparation minutieuse pour une expertise réussie." },
    { icon: Fan, title: "Service climatisation", featured: true, description: "Entretien et recharge pour un air sain et frais." },
    { icon: Disc, title: "Freins", featured: true, description: "Sécurité maximale avec nos forfaits freinage." },
    { icon: Laptop, title: "Diagnostic électronique", featured: true, description: "Analyse précise avec valise multi-marques." },
    { icon: CircleDot, title: "Pneus toutes marques", featured: true, description: "Vente, montage et équilibrage de vos pneus." },
    { icon: Repeat, title: "Courroie de distribution", featured: true, description: "Remplacement préventif pour la santé du moteur." },

    // Other Services
    { icon: Wind, title: "Contrôle antipollution" },
    { icon: Droplets, title: "Lavage châssis moteur" },
    { icon: Zap, title: "Electricité" },
    { icon: Disc, title: "Rectification disque de frein" },
    { icon: Zap, title: "Alternateur - Démarreur" },
    { icon: Scan, title: "Remplacement pare-brise" },
    { icon: Settings, title: "Montage équilibrage" },
    { icon: Warehouse, title: "Gardiennage pneus-roues" },
    { icon: Wind, title: "Echappement" },
    { icon: Activity, title: "Amortisseurs" },
    { icon: Layers, title: "Service multi-marque" },
    { icon: CircleDot, title: "Embrayage" },
    { icon: Battery, title: "Batterie" },
    { icon: Car, title: "Prise en charge carrosserie" }
];

const mainServices = services.filter(s => s.featured);
const otherServices = services.filter(s => !s.featured);

const team = [
    { name: 'Anthony Lanero', role: 'Mécanicien automobile', photo: '/team/Anthony L.JPG', initials: 'AL' },
    { name: 'Quentin Weiss', role: 'Mécanicien automobile', photo: '/team/Quentin Weiss.JPG', initials: 'QW' },
    { name: 'Jean-François Höhn', role: 'Directeur', initials: 'JH' },
    { name: 'Miguel Teixeira', role: 'Apprenti mécanicien 3ème année', initials: 'MT' },
];

export default function ServicesContent() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Container size="md" className="pt-32 pb-12">
                <SectionTitle
                    as="h1"
                    size="lg"
                    title="Excellence en mécanique automobile"
                    description="Découvrez notre gamme complète de services professionnels pour l'entretien et la réparation de votre véhicule"
                />
            </Container>

            <Container size="md" className="py-8">
                <SectionTitle size="sm" title="Nos services principaux" className="mb-10" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mainServices.map((service) => (
                        <Card key={service.title}>
                            <service.icon className="w-8 h-8 text-brand mb-4" />
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{service.title}</h3>
                            <p className="text-gray-600">{service.description}</p>
                        </Card>
                    ))}
                </div>
            </Container>

            <Container className="py-16">
                <SectionTitle
                    size="sm"
                    title="Nos autres services"
                    description="Une expertise complète pour répondre à chaque besoin spécifique de votre véhicule, avec la même exigence de qualité."
                    className="mb-16"
                />
                <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
                    {otherServices.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="w-[calc(50%-6px)] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
                        >
                            <Card className="p-3 sm:p-5 h-full flex flex-col sm:flex-row items-center text-center sm:text-left hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className="w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center text-brand mb-1 sm:mb-0 sm:mr-4 shrink-0">
                                    <service.icon className="w-6 h-6" />
                                </div>
                                <span className="text-sm sm:text-base font-semibold text-gray-800">{service.title}</span>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>

            <Container size="md" className="py-12">
                <SectionTitle
                    title="Des experts passionnés"
                    description="Une équipe de professionnels dévoués qui met son expertise au service de votre véhicule"
                    className="mb-16"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map(({ name, role, photo, initials }) => (
                        <Card key={name} variant="raised" className="p-6 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300">
                            <div className="relative h-56 mb-6 rounded-lg overflow-hidden bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                                {photo
                                    ? <Image src={photo} alt={`${name} - ${role}`} fill className="object-cover" quality={95} />
                                    : <span className="text-gray-600 text-4xl font-light tracking-widest">{initials}</span>}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
                            <p className="text-brand font-medium text-sm uppercase tracking-wide">{role}</p>
                        </Card>
                    ))}
                </div>
            </Container>

            <Container className="pt-16 sm:pt-32 pb-12">
                <Card variant="panel" className="p-6 sm:p-12 max-w-4xl mx-auto text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Prêt à confier votre véhicule ?</h3>
                    <p className="text-xl text-gray-600 mb-8">
                        Demandez un devis personnalisé et bénéficiez de notre expertise professionnelle
                    </p>
                    <Button href="/contact" showArrow>Demander un devis</Button>
                    <div className="mt-8 mx-auto w-fit sm:w-auto flex flex-col sm:flex-row items-start sm:items-center justify-center gap-2 sm:gap-8 text-sm text-gray-500">
                        <CheckItem variant="plain">Devis gratuit</CheckItem>
                        <CheckItem variant="plain">Intervention rapide</CheckItem>
                        <CheckItem variant="plain">Garantie qualité</CheckItem>
                    </div>
                </Card>
            </Container>

            <Container size="md" className="py-12">
                <SectionTitle
                    title="Restez mobile pendant vos réparations"
                    description="Profitez de nos véhicules de prêt à partir de 30 CHF/jour pour ne jamais être immobilisé"
                    className="mb-20"
                />
                <Card variant="panel" className="overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                    <div className="relative h-96 lg:h-auto">
                        <Image
                            src="/cars/voiturePret.JPG"
                            alt="Véhicule de prêt du Garage Maison-Blanche"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-black/20 to-transparent" />
                        <div className="absolute top-6 right-6 bg-brand text-white px-4 py-2 rounded-full font-bold shadow-lg">
                            dès 30 CHF/jour
                        </div>
                    </div>

                    <div className="p-6 sm:p-8 lg:p-12 space-y-4">
                        <CheckItem variant="soft">
                            <span className="font-semibold text-brand">Véhicule à disposition dès 30 CHF/jour</span> avec boîte automatique ou manuelle
                        </CheckItem>
                        <CheckItem variant="soft">
                            <span className="font-semibold text-green-600">Service gratuit</span> : prise en charge à domicile dans un rayon de 10 km
                        </CheckItem>
                        <div className="pt-8">
                            <Button href="/contact" showArrow>Réserver maintenant</Button>
                            <p className="text-sm text-gray-500 mt-3">Contactez-nous pour plus d&apos;informations</p>
                        </div>
                    </div>
                </Card>
            </Container>
        </div>
    );
}
