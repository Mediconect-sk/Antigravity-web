import React from 'react';
import { Check, ExternalLink, LayoutDashboard, Smartphone } from 'lucide-react';
import { ORDEVIA } from '@/lib/seo';

/**
 * Sekcia „Ukážka naživo“ – návštevník si Ordeviu CRM aj Conect pozrie hneď,
 * na vymyslených dátach (vzor: mygrep.sk, Viktor 1. 12. 2026).
 * Tvrdenia platia pre nasadené ukážky – ORDEVIA.md, časť 2:
 *  - CRM: formulár na demo.ordevia.sk (meno, e-mail, telefón, súhlas) → hneď
 *    prístup do CRM s fiktívnou klinikou; Ordevia založí Mediconectu úlohu
 *    „Zavolať do 24 h“.
 *  - Conect: connect-demo.ordevia.sk, bez prihlásenia, fiktívna klinika.
 * QR kódy sa zobrazujú len od šírky md, na mobile stačí tlačidlo.
 */

type Karta = {
    ikona: React.ReactNode;
    nazov: string;
    pre: string;
    stitok: string;
    podnadpis: string;
    kroky: string[];
    cta: string;
    href: string;
    poznamka: string;
    qr?: React.ReactNode;
    zvyraznena?: boolean;
};

function KartaUkazky({ k }: { k: Karta }) {
    return (
        <article
            className={`glass rounded-3xl p-7 lg:p-9 flex flex-col ${
                k.zvyraznena ? 'border border-teal/30 shadow-[0_24px_60px_-30px_rgba(60,151,163,0.55)]' : 'border border-white/5'
            }`}
        >
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4 mb-5">
                <div className="flex items-center gap-4">
                    <span className="inline-flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                        {k.ikona}
                    </span>
                    <div>
                        <p className="text-teal text-xs font-semibold uppercase tracking-widest font-kanit">{k.pre}</p>
                        <h3 className="text-2xl font-bold font-kanit leading-tight">{k.nazov}</h3>
                    </div>
                </div>
                <span className="self-start shrink-0 rounded-full bg-[#E7F6EF] text-[#1F7A55] text-[11px] font-bold uppercase tracking-wider px-3 py-1.5">
                    {k.stitok}
                </span>
            </div>

            <p className="text-white/55 text-sm font-stolzl mb-5">{k.podnadpis}</p>

            <ol className="space-y-3.5 mb-8">
                {k.kroky.map((krok) => (
                    <li key={krok} className="flex items-start gap-3 text-white/80 font-stolzl leading-snug">
                        <span className="mt-0.5 inline-flex w-5 h-5 shrink-0 items-center justify-center rounded-full bg-[#E7F6EF] text-[#1F7A55]">
                            <Check size={13} strokeWidth={3} />
                        </span>
                        {krok}
                    </li>
                ))}
            </ol>

            <div className="mt-auto flex items-end gap-5">
                <div className="flex-1">
                    <a
                        href={k.href}
                        target="_blank"
                        rel="noopener"
                        className={`flex w-full items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${
                            k.zvyraznena
                                ? 'bg-teal text-navy-dark hover:bg-teal/90'
                                : 'border border-teal/40 text-white hover:border-teal hover:text-teal'
                        }`}
                    >
                        {k.cta}
                        <ExternalLink size={16} />
                    </a>
                    <p className="mt-3 text-center text-[12px] text-white/40 font-stolzl">{k.poznamka}</p>
                </div>
                {k.qr && (
                    <div className="hidden md:flex flex-col items-center shrink-0">
                        <div className="w-24">{k.qr}</div>
                        <p className="mt-1.5 text-[11px] text-white/40 font-stolzl">Naskenujte mobilom</p>
                    </div>
                )}
            </div>
        </article>
    );
}

export default function UkazkaNazivo({
    qrCrm,
    qrApp,
    id = 'ukazka',
}: {
    qrCrm?: React.ReactNode;
    qrApp?: React.ReactNode;
    id?: string;
}) {
    const karty: Karta[] = [
        {
            ikona: <LayoutDashboard size={24} />,
            pre: 'Pre kliniku a tím',
            nazov: 'Ordevia CRM',
            stitok: 'Zadarmo',
            podnadpis: 'Celé to zaberie pár minút.',
            kroky: [
                'Vyplníte meno, e-mail a telefón.',
                'Hneď vstúpite do CRM ukážkovej kliniky.',
                'Pozriete si kalendár, pacientov, leady a kampane na vymyslených dátach.',
                'Ozveme sa vám a prejdeme, čo by Ordevia robila vo vašej ambulancii.',
            ],
            cta: 'Získať prístup do ukážky',
            href: ORDEVIA.demoUrl,
            poznamka: 'Ukážku prevádzkuje Ordevia na demo.ordevia.sk.',
            qr: qrCrm,
            zvyraznena: true,
        },
        {
            ikona: <Smartphone size={24} />,
            pre: 'Pohľad pacienta',
            nazov: 'Ordevia Conect',
            stitok: 'Bez prihlásenia',
            podnadpis: 'Otvorí sa hneď, najlepšie v mobile.',
            kroky: [
                'Otvoríte ukážku aplikácie pre pacientov.',
                'Prejdete si ambulancie a termíny tak, ako ich vidí pacient.',
                'Pozriete si prípravu na návštevu a správy s klinikou.',
            ],
            cta: 'Otvoriť ukážku Conect',
            href: ORDEVIA.connectDemoUrl,
            poznamka: 'Vymyslená klinika, žiadne skutočné údaje.',
            qr: qrApp,
        },
    ];

    return (
        <section id={id} className="py-20 lg:py-24 relative z-10 scroll-mt-24">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end mb-12">
                    <div>
                        <p className="text-teal text-sm font-semibold uppercase tracking-widest mb-4">Ukážka naživo</p>
                        <h2 className="text-3xl lg:text-5xl font-bold font-kanit leading-tight">
                            Pozrite sa do Ordevie <span className="text-gradient">ešte dnes.</span>
                        </h2>
                        <p className="mt-5 text-lg text-white/60 font-stolzl leading-relaxed">
                            Nemusíte čakať na stretnutie. Do ukážky vstúpite hneď a uvidíte systém, v ktorom bude
                            pracovať váš tím aj vaši pacienti.
                        </p>
                    </div>
                    <ul className="space-y-4">
                        {[
                            'Nezáväzne: nič nepodpisujete, nič neplatíte.',
                            'Klinika aj pacienti v ukážke sú vymyslení, skúšať môžete čokoľvek.',
                            'CRM pre tím aj aplikáciu pre pacienta si pozriete vedľa seba.',
                        ].map((t) => (
                            <li key={t} className="flex items-start gap-3 text-white/75 font-stolzl">
                                <span className="mt-0.5 inline-flex w-6 h-6 shrink-0 items-center justify-center rounded-full bg-[#E7F6EF] text-[#1F7A55]">
                                    <Check size={14} strokeWidth={3} />
                                </span>
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {karty.map((k) => (
                        <KartaUkazky key={k.nazov} k={k} />
                    ))}
                </div>
            </div>
        </section>
    );
}
