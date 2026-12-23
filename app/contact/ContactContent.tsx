'use client'
import { useState } from 'react';
import { UserPlus, QrCode, Phone, Smartphone, Mail, MapPin, Fuel, ArrowRight } from 'lucide-react';
import QrCodeModal from '@/app/components/QrCodeModal';

const card = 'bg-white rounded-2xl border border-gray-100 shadow-sm p-6';
const maps = 'https://www.google.com/maps?q=Garage+Maison-Blanche+500+Route+de+Chancy+1284+Chancy';
const coords = [
    { icon: Phone, label: 'Garage', value: '+41 22 756 04 04', href: 'tel:+41227560404' },
    { icon: Smartphone, label: 'Mobile', value: '+41 79 360 13 47', href: 'tel:+41793601347' },
    { icon: Mail, label: 'E-mail', value: 'atelier@garage-maisonblanche.ch', href: 'mailto:atelier@garage-maisonblanche.ch' },
    { icon: MapPin, label: 'Adresse', value: 'Route de Chancy 500, 1284 Chancy', href: maps, target: '_blank' },
];
const hours = [
    { day: 'Lundi - Jeudi', am: '07:30 - 12:00', pm: '13:30 - 18:00' },
    { day: 'Vendredi', am: '07:30 - 12:00', pm: '13:30 - 17:00' },
];

export default function ContactContent() {
    const [isQrOpen, setIsQrOpen] = useState<boolean>(false);

    const handleAddContact = async (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (typeof window !== 'undefined' && navigator.canShare) {
            try {
                const res = await fetch('/api/vcard');
                const vcardText = await res.text();
                const file = new File([vcardText], 'garage-maisonblanche.vcf', { type: 'text/vcard' });
                if (navigator.canShare({ files: [file] })) {
                    e.preventDefault();
                    await navigator.share({
                        files: [file],
                        title: 'Garage Maison-Blanche SA',
                    });
                }
            } catch {
                // Fallback direct navigation
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10 text-center">Contactez-nous à Chancy</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-6">
                        <div className={card}>
                            <ul className="space-y-5">
                                {coords.map(({ icon: Icon, label, value, href, target }) => (
                                    <li key={label} className="flex items-start gap-3">
                                        <Icon className="w-5 h-5 mt-1 shrink-0 text-[#303F9F]" />
                                        <div className="min-w-0">
                                            <p className="text-sm text-gray-500">{label}</p>
                                            <a href={href} target={target} rel={target && 'noopener noreferrer'} className="font-semibold text-gray-900 hover:text-[#303F9F] wrap-break-word">{value}</a>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={card}>
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Horaires d&apos;ouverture</h2>
                            <dl className="space-y-3 text-gray-600">
                                {hours.map(({ day, am, pm }) => (
                                    <div key={day} className="flex justify-between gap-4">
                                        <dt>{day}</dt>
                                        <dd className="text-right leading-tight"><div>{am}</div><div>{pm}</div></dd>
                                    </div>
                                ))}
                                <div className="flex justify-between gap-4 text-gray-400"><dt>Samedi - Dimanche</dt><dd>Fermé</dd></div>
                            </dl>
                        </div>

                        <div className={card}>
                            <div className="flex flex-col gap-3">
                                <a href="/api/vcard" onClick={handleAddContact} className="w-full px-5 py-3.5 rounded-xl bg-[#303F9F] hover:bg-[#283593] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors">
                                    <UserPlus size={18} />
                                    <span>Ajouter aux contacts</span>
                                </a>
                                <button onClick={() => setIsQrOpen(true)} className="w-full px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer">
                                    <QrCode size={18} className="text-[#303F9F]" />
                                    <span>Scanner avec votre téléphone</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <div className="relative flex-1 min-h-[420px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                            <iframe
                                src="https://www.google.com/maps?q=Garage+Maison-Blanche+SA,+Chancy&hl=fr&z=15&output=embed"
                                className="absolute inset-0 w-full h-full"
                                style={{ border: 0 }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Localisation du Garage Maison-Blanche à Chancy sur Google Maps"
                            />
                            <a href={maps} target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 px-4 py-2.5 rounded-xl bg-[#303F9F] text-white font-semibold text-sm flex items-center gap-2 shadow-lg">
                                <MapPin size={16} />
                                Ouvrir dans Google Maps
                            </a>
                        </div>
                        <a href="https://station-maisonblanche.ch" target="_blank" rel="noopener noreferrer" className={card + ' flex items-center gap-4 hover:border-gray-300 transition-colors'}>
                            <Fuel className="w-6 h-6 shrink-0 text-[#303F9F]" />
                            <span className="flex-1 font-semibold text-gray-900">La Station-Service Maison-Blanche est juste à côté</span>
                            <ArrowRight className="w-5 h-5 shrink-0 text-gray-400" />
                        </a>
                    </div>
                </div>
            </div>

            <QrCodeModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
        </div>
    );
}
