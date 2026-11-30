'use client';

import PageHero from '@/components/PageHero';
import NewsletterPrihlasenie from '@/components/NewsletterPrihlasenie';
import { trail } from '@/lib/seo';

const body = [
    { title: 'Jedna téma v každom čísle', desc: 'Prax ambulancie ako firmy: samoplatby, objednávanie, tím, marketing a čísla, z ktorých sa dá rozhodovať.' },
    { title: 'Kliknete na tému, ktorú riešite', desc: 'V každom čísle si vyberiete, čo je pre vás aktuálne. Ozveme sa vám spravidla do 7 dní.' },
    { title: 'Bez zbytočných e-mailov', desc: 'Píšeme, keď vyjde nové číslo. Odhlásiť sa môžete jedným kliknutím v každom e-maile.' },
];

export default function NewsletterContent() {
    return (
        <div className="min-h-screen">
            <PageHero
                breadcrumbs={trail('/newsletter')}
                title="Newsletter Efektívna ambulancia"
                subtitle="To, čo vás na medicíne neučili. Podnikanie, riadenie ambulancie, marketing, AI, financie a ochrana majetku."
                badge="Newsletter"
            />
            <section className="pt-10 pb-24 relative z-10">
                <div className="max-w-5xl mx-auto px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-start">
                    <ul className="space-y-4">
                        {body.map((b, i) => (
                            <li key={b.title} className="glass rounded-2xl p-5 flex gap-4">
                                <span className="text-teal font-kanit font-bold">{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                    <div className="font-kanit font-semibold">{b.title}</div>
                                    <p className="text-white/60 text-sm font-stolzl mt-1">{b.desc}</p>
                                </div>
                            </li>
                        ))}
                        <li className="text-white/50 text-sm font-stolzl px-1">
                            Píše PhDr. Víťazoslav Struhár, CEO Mediconect · Head of MyMedical.
                        </li>
                    </ul>
                    <NewsletterPrihlasenie />
                </div>
            </section>
        </div>
    );
}
