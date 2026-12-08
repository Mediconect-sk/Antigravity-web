import Link from 'next/link';
import {
    ArrowRight,
    CalendarCheck,
    Cake,
    Database,
    Globe,
    LayoutDashboard,
    Mail,
    Share2,
    Sparkles,
    Star,
} from 'lucide-react';
import { OrdeviaSymbol } from './OrdeviaLogo';
import OrdeviaCrmPhones from './OrdeviaCrmPhones';
import { ORDEVIA } from '@/lib/seo';

/**
 * Ordevia CRM na domovskej stránke (rozhodnutie Viktora 8. 12. 2026, mení rozhodnutie
 * z 13. 10. 2026, že Ordevia patrí len na vlastnú stránku). Stojí pod štyrmi oblasťami:
 * ukazuje nástroj, ktorým Mediconect ambulanciu drží, nie samostatný softvér na predaj.
 *
 * Každé tvrdenie musí platiť pre nasadenú verziu Ordevie – pozri ORDEVIA.md, časť 4.
 * Jediná výnimka je AI marketér so štítkom „Pripravujeme" (Viktor 8. 12. 2026; v kóde je
 * výroba vizuálov v značke kliniky, celý Publisher sa stavia – epic #5296 v repozitári Ordevia).
 * Slová „jedinečný / jediný na trhu" sem nepatria (ORDEVIA.md, časť 5).
 *
 * Bez framer-motion a bez 'use client': obsah je vždy v HTML.
 */

const NASTROJE = [
    { Icon: Globe, nazov: 'Web ambulancie', text: 'Cenník, tím a zákroky z jednej databázy. Hodiny a dovolenky sa prenesú aj do Google. Každý pondelok správa o webe.' },
    { Icon: Share2, nazov: 'Sociálne siete', text: 'Týždenný návrh príspevkov pre LinkedIn, Facebook a Instagram. Vy schválite, CRM naplánuje a zverejní.' },
    { Icon: Mail, nazov: 'E-maily v značke ambulancie', text: 'Šablóny z hotových blokov. Kampane len pacientom s platným súhlasom.' },
    { Icon: Database, nazov: 'Databáza a súhlasy', text: 'Pacienti, kontakty a súhlasy na jednom mieste, so zberom aj evidenciou.' },
    { Icon: Star, nazov: 'Recenzie', text: 'Po vybavenom termíne odíde pacientovi automatická žiadosť o hodnotenie.' },
    { Icon: CalendarCheck, nazov: 'Objednávanie', text: 'Online bez registrácie, pripomienky e-mailom a čakacia listina.' },
    { Icon: LayoutDashboard, nazov: 'Prehľad dňa a tímový chat', text: 'Čo dnes vyžaduje pozornosť a komunikácia tímu bez súkromných aplikácií.' },
    { Icon: Cake, nazov: 'Priania pacientom', text: 'K narodeninám a meninám automaticky.' },
];

/** Poradie v mriežke 3 × 3 so stredom: index nástroja, alebo null pre stred. */
const MRIEZKA: (number | null)[] = [0, 1, 2, 3, null, 4, 5, 6, 7];

export default function OrdeviaNastroje() {
    return (
        <section aria-labelledby="ordevia-nastroje-nadpis" className="relative z-10 py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#0A2B40] p-7 sm:p-10 lg:p-14">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-50"
                        style={{ backgroundImage: 'linear-gradient(rgba(136,213,219,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(136,213,219,.06) 1px, transparent 1px)', backgroundSize: '56px 56px' }}
                    />

                    {/* Hlavička */}
                    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 lg:mb-12">
                        <div className="lg:col-span-8">
                            <p className="font-kanit text-xs font-bold uppercase tracking-[0.2em] text-[#88D5DB] mb-4 flex items-center gap-3">
                                <OrdeviaSymbol size={26} />
                                Ordevia CRM · nástroj, ktorým to držíme
                            </p>
                            <h2 id="ordevia-nastroje-nadpis" className="font-kanit font-light text-3xl lg:text-5xl leading-tight text-balance !text-[#F2F6F8]">
                                Web, siete, pacienti aj recenzie. <strong className="font-semibold">V jednom systéme.</strong>
                            </h2>
                            <p className="mt-5 font-stolzl text-[#A9BFCC] leading-relaxed max-w-2xl">
                                Namiesto piatich nástrojov a piatich hesiel jeden pracovný systém pre recepciu, lekára aj vedenie. Nastavíme ho za vás a staráme sa oň.
                            </p>
                        </div>
                        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                            <a
                                href={ORDEVIA.demoUrl}
                                target="_blank"
                                rel="noopener"
                                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#88D5DB] text-[#041D2C] font-kanit font-semibold px-6 py-3.5 whitespace-nowrap"
                            >
                                Vyžiadať prístup do ukážky
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                            </a>
                            <Link href={ORDEVIA.servicePath} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#88D5DB]/40 text-[#F2F6F8] font-kanit font-semibold px-6 py-3.5 whitespace-nowrap">
                                Viac o Ordevii
                            </Link>
                        </div>
                    </div>

                    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                        {/* Schéma: CRM v strede, osem nástrojov okolo */}
                        <div className="lg:col-span-8">
                            <div className="relative">
                                {/* Spojnice zo stredu k ôsmim nástrojom (len na širokej obrazovke) */}
                                <svg aria-hidden="true" viewBox="0 0 300 300" preserveAspectRatio="none" className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none">
                                    {[[50, 50], [150, 50], [250, 50], [50, 150], [250, 150], [50, 250], [150, 250], [250, 250]].map(([x, y], i) => (
                                        <line key={i} x1="150" y1="150" x2={x} y2={y} stroke="#88D5DB" strokeOpacity=".35" strokeWidth="1" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
                                    ))}
                                </svg>
                                <ul className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                                    {MRIEZKA.map((idx, pozicia) =>
                                        idx === null ? (
                                            <li key="stred" aria-hidden="true" className="hidden sm:flex flex-col items-center justify-center rounded-2xl bg-[#041D2C] border-2 border-[#88D5DB] p-4 text-center shadow-[0_0_60px_-10px_rgba(136,213,219,.45)]">
                                                <OrdeviaSymbol size={44} />
                                                <span className="mt-2 font-kanit font-semibold text-[#F2F6F8]">Ordevia CRM</span>
                                                <span className="font-stolzl text-xs text-[#88D5DB]">jedno prihlásenie</span>
                                            </li>
                                        ) : (
                                            <li key={pozicia} className="rounded-2xl bg-[#fff] p-5 text-[#041D2C]">
                                                {(() => {
                                                    const { Icon, nazov, text } = NASTROJE[idx];
                                                    return (
                                                        <>
                                                            <span className="flex items-center gap-3.5 sm:flex-col sm:items-start sm:gap-3">
                                                                {/* Ikona: tmavá dlaždica so zvýrazneným symbolom v značkovej tyrkysovej, aby bola čitateľná aj na mobile */}
                                                                <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#0A2B40] to-[#1F6F7A] text-[#88D5DB] shadow-[0_8px_18px_-8px_rgba(10,43,64,.55),inset_0_1px_0_rgba(255,255,255,.18)] ring-1 ring-[#88D5DB]/30">
                                                                    <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                                                                </span>
                                                                <span className="font-kanit text-base font-semibold leading-tight">{nazov}</span>
                                                            </span>
                                                            <span className="mt-3 block font-stolzl text-sm leading-snug text-[#3F4B54] sm:mt-2 sm:text-xs">{text}</span>
                                                        </>
                                                    );
                                                })()}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>

                            {/* AI marketér – pripravujeme */}
                            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-dashed border-[#88D5DB]/60 bg-[#041D2C]/70 p-5">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#88D5DB] text-[#041D2C]"><Sparkles size={22} aria-hidden="true" /></span>
                                <div className="flex-1">
                                    <p className="flex flex-wrap items-center gap-2 font-kanit font-semibold text-[#F2F6F8]">
                                        Vlastný AI marketér
                                        <span className="rounded-full bg-[#88D5DB]/15 px-2.5 py-0.5 text-[11px] font-stolzl font-semibold uppercase tracking-wider text-[#88D5DB]">Pripravujeme</span>
                                    </p>
                                    <p className="mt-1 font-stolzl text-sm text-[#A9BFCC] leading-snug">
                                        Z jedného nápadu pripraví text pre web, siete aj newsletter a k nemu vizuál v značke vašej ambulancie. Vy len schvaľujete.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Skutočné obrazovky CRM (údaje sú vymyslené) */}
                        <div className="lg:col-span-4">
                            <OrdeviaCrmPhones />
                            <p className="mt-3 text-center font-stolzl text-xs text-[#7F97A5]">Skutočné obrazovky CRM, údaje sú vymyslené.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
