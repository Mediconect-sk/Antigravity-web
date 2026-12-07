'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PillarPage from '@/components/PillarPage';
import PrijmyMapa from '@/components/PrijmyMapa';
import MagicalButton from '@/components/MagicalButton';
import {
    Building2, FileText, Activity, HeartPulse, Plane, Droplet, Handshake, Wallet,
    Check, X, Search, CalendarCheck, Mail, Stethoscope, Repeat, ArrowRight, ArrowDown,
} from 'lucide-react';
import { trail, ORDEVIA } from '@/lib/seo';

/**
 * Business partner → Samoplatcovské služby.
 *
 * Podklady (7. 12. 2026, od Viktora): štúdia „Samoplatcovské služby v slovenskej
 * ambulancii“ (29. 11. 2026), prezentácia „Príjmy ambulancie mimo poisťovne“ v4,
 * anonymizovaný cenník všeobecnej ambulancie (9/2026), Pažitný, Kandilaki a kol.:
 * Priame platby u špecialistov (2025), prezentácia Zdravá hmotnosť.
 *
 * Tvrdenia o Ordevii len podľa ORDEVIA.md (tabuľka 4). Ceny Mediconectu ani
 * rozpočty na reklamu sa nezverejňujú. Pozvánky na prevenciu sú v Ordevii
 * zaradené na vývoj (#5761), preto „pripravujeme“.
 */

const eur = (n: number) => `${Math.round(n).toLocaleString('sk-SK')} €`;

/* ---------- 1. Sedem zdrojov príjmu ---------- */

type Zdroj = { icon: React.ReactNode; title: string; text: string; payer: string; price: string };

// Poradie: služby s vyššou cenou a opakovaným príjmom prvé, posudky a firmy ako
// rýchly štart na konci (previerka 7. 12. 2026). Prvé čísla, ktoré lekár uvidí,
// nemajú byť 15 až 30 €.
const ZDROJE: Zdroj[] = [
    { icon: <HeartPulse size={20} />, title: 'Programy starostlivosti', text: 'Zdravá hmotnosť, výživa, preventívne balíčky.', payer: 'Platí pacient', price: 'od 75 €' },
    { icon: <Droplet size={20} />, title: 'Podporná terapia', text: 'Infúzia či injekcia na žiadosť pacienta, po posúdení lekárom. Poisťovňa ju nehradí.', payer: 'Platí pacient', price: '30 – 200 €' },
    { icon: <Activity size={20} />, title: 'Diagnostika na žiadosť', text: 'EKG, odber či balíček vyšetrení bez indikácie lekára.', payer: 'Platí pacient', price: 'balíček 35 € + laboratórium' },
    { icon: <Plane size={20} />, title: 'Cestovná medicína', text: 'Vyšetrenie pred očkovaním, ktoré poisťovňa nehradí.', payer: 'Platí pacient', price: '15 €' },
    { icon: <Handshake size={20} />, title: 'Tretie strany', text: 'Športové kluby, komerčné poisťovne, správy na objednávku.', payer: 'Platí objednávateľ', price: 'správa 25 €' },
    { icon: <Building2 size={20} />, title: 'Firmy', text: 'Pracovné prehliadky v blokoch pre miestneho zamestnávateľa.', payer: 'Platí zamestnávateľ', price: 'medián 30 €' },
    { icon: <FileText size={20} />, title: 'Posudky a doklady', text: 'Vodičský a zbrojný preukaz, štúdium, práca v zahraničí.', payer: 'Platí pacient', price: '15 – 45 €' },
];

const OBSTOJI = [
    'Výkon, ktorý poisťovňa nehradí, napríklad posudok na vodičský či zbrojný preukaz',
    'Vyšetrenie na vlastnú žiadosť bez indikácie lekára',
    'Služba pre tretiu stranu: zamestnávateľ, športový klub, komerčná poisťovňa',
    'Doplnkové ordinačné hodiny v zákonnom režime',
    'Pacient, s ktorého poisťovňou nemáte zmluvu',
];
const NEOBSTOJI = [
    'Objednanie na konkrétny čas',
    'Prednostné vyšetrenie',
    'Recept, výmenný lístok, poukaz na kúpeľnú liečbu',
    'Potvrdenie o návšteve lekára',
    '„Manažment pacienta“ za starostlivosť, ktorú hradí poisťovňa',
];

function SedemZdrojov() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Prehľad</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Sedem zdrojov príjmu mimo poisťovne</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Každý zdroj má iného platiteľa. Od platiteľa závisí cena, doklad aj to, ako službu ponúknete.
                    </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl p-6 bg-[#041D2C] text-[#FAFAF8] flex flex-col justify-between min-h-[190px]">
                        <Wallet size={26} className="text-[#88D5DB]" />
                        <div>
                            <p className="text-xl font-semibold font-kanit leading-snug">Vaša ambulancia</p>
                            <p className="text-sm text-[#FAFAF8]/70 font-stolzl mt-1">Príjem, ktorého cenu, obsah aj kapacitu určujete vy.</p>
                        </div>
                    </div>
                    {ZDROJE.map((z) => (
                        <div key={z.title} className="glass rounded-2xl p-6 border border-white/5 flex flex-col gap-3 min-h-[190px]">
                            <div className="flex items-center justify-between">
                                <span className="w-10 h-10 rounded-xl bg-[#4CADB6] text-[#041D2C] grid place-items-center">{z.icon}</span>
                                <span className="text-xs font-semibold font-kanit text-teal">{z.payer}</span>
                            </div>
                            <p className="text-lg font-semibold font-kanit">{z.title}</p>
                            <p className="text-sm text-white/55 font-stolzl leading-relaxed">{z.text}</p>
                            <p className="mt-auto text-sm font-semibold font-kanit">{z.price}</p>
                        </div>
                    ))}
                </div>
                <p className="text-xs text-white/45 font-stolzl mt-4 text-center">
                    Ceny: anonymizovaný cenník všeobecnej ambulancie (9/2026), prieskum 39 cenníkov z dvoch krajov (november 2026) a verejný cenník polikliniky. Vaše ceny určuje váš cenník.
                </p>
            </div>
        </section>
    );
}

function Pravidla() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Pravidlá</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Čo obstojí a čo nie</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Platiť sa dá za službu s hodnotou, nie za prístup k starostlivosti, ktorú hradí poisťovňa.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                    <div className="glass rounded-3xl p-7 border border-white/5">
                        <p className="text-teal text-xs font-bold uppercase tracking-widest font-kanit mb-4">Obstojí: služba s hodnotou</p>
                        <ul className="space-y-3">
                            {OBSTOJI.map((t) => (
                                <li key={t} className="flex gap-3 font-stolzl text-white/70">
                                    <Check size={18} className="text-teal shrink-0 mt-0.5" />
                                    <span>{t}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="glass rounded-3xl p-7 border border-white/5">
                        <p className="text-[#B4534B] text-xs font-bold uppercase tracking-widest font-kanit mb-4">Neobstojí: poplatok bez opory</p>
                        <ul className="space-y-3">
                            {NEOBSTOJI.map((t) => (
                                <li key={t} className="flex gap-3 font-stolzl text-white/70">
                                    <X size={18} className="text-[#B4534B] shrink-0 mt-0.5" />
                                    <span>{t}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <p className="text-xs text-white/45 font-stolzl mt-4 text-center max-w-3xl mx-auto">
                    Formulácia „na vlastnú žiadosť“ sama osebe oprávnenie na poplatok nevytvára. Rozhoduje výkon, indikácia a zmluva s poisťovňou.
                    Zdroj: Pažitný, Kandilaki a kol.: Priame platby u špecialistov (2025); zákony č. 576, 577 a 578/2004 Z. z.
                </p>
            </div>
        </section>
    );
}

/* ---------- 2. Kalkulačka a modelové príklady ---------- */

function Pole({ label, value, onChange, suffix, min, max, step }: {
    label: string; value: number; onChange: (n: number) => void; suffix: string; min: number; max: number; step: number;
}) {
    return (
        <label className="block">
            <span className="flex justify-between text-sm font-stolzl text-white/60 mb-2">
                <span>{label}</span>
                <span className="font-semibold font-kanit text-white">{value.toLocaleString('sk-SK')} {suffix}</span>
            </span>
            <input
                type="range" min={min} max={max} step={step} value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full accent-[#4CADB6]"
                aria-label={label}
            />
        </label>
    );
}

function Kalkulacka() {
    const [kmen, setKmen] = useState(2000);
    const [podiel, setPodiel] = useState(10);
    const [cena, setCena] = useState(60);
    const [naklady, setNaklady] = useState(20);
    const vyuziti = Math.round((kmen * podiel) / 100);
    const trzby = vyuziti * cena;
    const prispevok = vyuziti * Math.max(cena - naklady, 0);
    const nakladyRok = trzby - prispevok;
    const pct = trzby > 0 ? Math.round((nakladyRok / trzby) * 100) : 0;
    return (
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <div className="glass rounded-3xl p-7 border border-white/5 space-y-6">
                <Pole label="Pacienti v kmeni" value={kmen} onChange={setKmen} suffix="" min={500} max={5000} step={100} />
                <Pole label="Službu využije ročne" value={podiel} onChange={setPodiel} suffix="%" min={1} max={30} step={1} />
                <Pole label="Cena služby" value={cena} onChange={setCena} suffix="€" min={10} max={200} step={5} />
                <Pole label="Priame náklady na jednu službu" value={naklady} onChange={(n) => setNaklady(Math.min(n, cena))} suffix="€" min={0} max={150} step={5} />
            </div>
            <div className="rounded-3xl p-7 bg-[#041D2C] text-[#FAFAF8] flex flex-col">
                <p className="text-[#88D5DB] text-xs font-bold uppercase tracking-widest font-kanit">Jedna služba za rok · ilustračný model</p>
                <p className="text-sm text-[#FAFAF8]/70 font-stolzl mt-6">Zostane vám po priamych nákladoch</p>
                <p className="text-5xl font-bold font-kanit mt-1">{eur(prispevok)}</p>
                <div className="flex h-4 rounded-full overflow-hidden mt-6">
                    <div className="bg-[#7F959D]" style={{ width: `${pct}%` }} />
                    <div className="bg-[#4CADB6]" style={{ width: `${100 - pct}%` }} />
                </div>
                <div className="grid grid-cols-3 gap-3 mt-6 text-sm font-stolzl">
                    <div><span className="text-[#FAFAF8]/60 block">Návštevy</span><span className="text-lg font-semibold font-kanit">{vyuziti.toLocaleString('sk-SK')}</span></div>
                    <div><span className="text-[#FAFAF8]/60 block">Tržby</span><span className="text-lg font-semibold font-kanit">{eur(trzby)}</span></div>
                    <div><span className="text-[#FAFAF8]/60 block">Priame náklady</span><span className="text-lg font-semibold font-kanit">{eur(nakladyRok)}</span></div>
                </div>
                <p className="text-xs text-[#FAFAF8]/55 font-stolzl mt-auto pt-6">
                    Hodnoty si dosaďte vlastné. Nie je to prognóza ani sľub výsledku. Model nezahŕňa fixné náklady, dane ani obmedzenia kapacity.
                </p>
            </div>
        </div>
    );
}

type Model = { name: string; service: string; price: number; cost: number };
const MODELS: Model[] = [
    { name: 'Špecialista s prístrojom', service: 'vyšetrenie mimo hradeného rozsahu', price: 95, cost: 40 },
    { name: 'Všeobecný lekár', service: 'pracovná prehliadka pre firmu', price: 35, cost: 18 },
];

function ModelCard({ m }: { m: Model }) {
    const contribution = m.price - m.cost;
    const costPct = Math.round((m.cost / m.price) * 100);
    return (
        <div className="glass rounded-3xl p-6 border border-white/5 flex flex-col gap-4">
            <div>
                <span className="text-teal text-xs font-bold uppercase tracking-widest font-kanit">{m.name}</span>
                <p className="text-lg font-semibold font-kanit mt-1">{m.service} · {eur(m.price)}</p>
            </div>
            <div className="flex h-11 rounded-xl overflow-hidden text-sm font-semibold font-kanit">
                <div className="flex items-center justify-center bg-[#D9DEE1] text-[#2E3C44]" style={{ width: `${costPct}%` }}>náklady {eur(m.cost)}</div>
                <div className="flex items-center justify-center bg-[#4CADB6] text-[#041D2C]" style={{ width: `${100 - costPct}%` }}>zostane {eur(contribution)}</div>
            </div>
            <p className="text-sm font-stolzl text-white/60">Pri 20 návštevách mesačne vám zostane <strong className="font-kanit text-white">{eur(contribution * 20)}</strong>.</p>
        </div>
    );
}

const openContact = () => window.dispatchEvent(new Event('open_contact_modal'));

/** Výzva hneď pod úvodom: PageHero tlačidlá nemá, preto je prvým blokom `lead`. */
function UvodnaVyzva() {
    return (
        <div className="relative z-10 -mt-8 pb-4 px-6 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
                <MagicalButton onClick={openContact}>Dohodnúť vstupnú konzultáciu</MagicalButton>
                <a href="#kalkulacka" className="inline-flex items-center gap-2 rounded-2xl border border-[#041D2C]/20 px-7 py-5 text-lg font-semibold font-kanit" style={{ textDecoration: 'none' }}>
                    Spočítať potenciál <ArrowDown size={18} />
                </a>
            </div>
            <p className="text-sm text-white/50 font-stolzl">30 minút · bezplatne · nezáväzne</p>
        </div>
    );
}

function Ekonomika() {
    return (
        <section id="kalkulacka" className="py-16 relative z-10 scroll-mt-24">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Potenciál vášho kmeňa</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Rast z pacientov a hodín, ktoré už máte</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Rozhoduje príspevok z návštevy, teda to, čo vám zostane po priamych nákladoch. Nie cena v cenníku. Posuňte čísla a pozrite sa, čo urobí jedna služba za rok.
                    </p>
                </div>
                <Kalkulacka />
                <div className="grid md:grid-cols-2 gap-5 mt-6">
                    {MODELS.map((m) => <ModelCard key={m.name} m={m} />)}
                </div>
                <p className="text-center text-xs text-white/45 font-stolzl mt-4">
                    Modelové príklady pri voľnej kapacite, bez DPH. Ceny 35 € a 95 € sú z verejných cenníkov, priame náklady sú pracovný predpoklad. Ak je kalendár plný, odpočítava sa aj výkon, ktorý nový termín vytlačí.
                </p>
                <div className="flex justify-center mt-8">
                    <button type="button" onClick={openContact} className="inline-flex items-center gap-2 rounded-xl bg-[#041D2C] px-5 py-3 text-sm font-semibold font-kanit cursor-pointer" style={{ color: '#FAFAF8' }}>
                        Prejsť vlastné čísla na konzultácii <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}

/* ---------- 3. Ako to rieši Ordevia Conect u pacienta ---------- */

const CESTA = [
    { icon: <Search size={14} />, krok: 'Hľadá', dnes: 'služby ani podmienky nevidno', ordevia: 'služba s podmienkami na webe ambulancie' },
    { icon: <CalendarCheck size={14} />, krok: 'Objedná sa', dnes: 'telefonát v ordinačných hodinách', ordevia: 'služba a termín online, bez účtu a hesla' },
    { icon: <Mail size={14} />, krok: 'Pred návštevou', dnes: 'bez pripomienky a pokynov', ordevia: 'e-mail s potvrdením, pripomienkou a prípravou' },
    { icon: <Stethoscope size={14} />, krok: 'Návšteva', dnes: 'sestra vysvetľuje pri okienku', ordevia: 'pacient príde pripravený' },
    { icon: <Repeat size={14} />, krok: 'Návrat', dnes: 'nikto ho nepozve', ordevia: 'pozvánka na prevenciu (pripravujeme)' },
];

const MODULY = [
    { nazov: 'Zdravá hmotnosť', popis: 'Kalkulačka v telefóne, ktorá nič neukladá, a objednanie konzultácie u vás. Program s nutričným terapeutom na 3 alebo 6 mesiacov za cenu z vášho cenníka.', stav: 'V aplikácii', note: 'V ambulancii sa zapína po podpise DPIA a zmluvy o spracúvaní.' },
    { nazov: 'Výživa a pohyb', popis: 'Plán stravy a pohybu, ktorý sa dá udržať.', stav: 'Pripravujeme', note: '' },
    { nazov: 'Prevencia+', popis: 'Preventívne prehliadky a balíčky na jednom mieste.', stav: 'Pripravujeme', note: '' },
];

function OrdeviaConect() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Ordevia Conect · pre pacienta</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Čo sa zmení pre platiaceho pacienta</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Každá služba prejde tou istou cestou: pacient ju nájde a objedná v Ordevia Conect, tím ju vybaví v Ordevia CRM.
                    </p>
                </div>

                <div className="grid md:grid-cols-5 gap-3">
                    {CESTA.map((c, i) => (
                        <div key={c.krok} className="glass rounded-2xl border border-white/5 overflow-hidden flex flex-col">
                            <div className="p-4 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-[#041D2C] text-[#88D5DB] grid place-items-center text-xs font-kanit font-semibold">{i + 1}</span>
                                <span className="font-semibold font-kanit">{c.krok}</span>
                            </div>
                            <div className="px-4 pb-3">
                                <span className="text-[11px] uppercase tracking-widest font-kanit text-white/40">Dnes</span>
                                <p className="text-sm font-stolzl text-white/55 mt-1">{c.dnes}</p>
                            </div>
                            <div className="px-4 py-3 mt-auto bg-[#4CADB6]/15 border-t border-[#4CADB6]/30">
                                <span className="text-[11px] uppercase tracking-widest font-kanit text-teal flex items-center gap-1">{c.icon} S Ordeviou</span>
                                <p className="text-sm font-stolzl text-white/80 mt-1">{c.ordevia}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
                    <div className="flex justify-center gap-5">
                        {[
                            { src: '/images/samoplatcovske/conect-vyber-sluzby.webp', alt: 'Ordevia Conect: pacient si vyberá službu pri online objednaní' },
                            { src: '/images/samoplatcovske/conect-moja-cesta.webp', alt: 'Ordevia Conect: Moja cesta s potvrdeným termínom a prípravou na návštevu' },
                        ].map((ph, i) => (
                            <div key={ph.src} className={`relative w-[44%] max-w-[220px] rounded-[2rem] border-[6px] border-[#041D2C] overflow-hidden shadow-2xl bg-[#fff] ${i === 1 ? 'mt-10' : ''}`} style={{ aspectRatio: '390 / 844' }}>
                                <Image src={ph.src} alt={ph.alt} fill sizes="220px" className="object-cover object-top" />
                            </div>
                        ))}
                    </div>
                    <div>
                        <span className="text-teal text-xs font-bold uppercase tracking-widest font-kanit">V aplikácii pacienta</span>
                        <h3 className="text-2xl font-bold font-kanit mt-2 mb-4">Služba, termín a príprava v jednom telefóne</h3>
                        <ul className="space-y-3 font-stolzl text-white/70">
                            <li className="flex gap-3"><Check size={18} className="text-teal shrink-0 mt-0.5" /><span>Pacient vyberie ambulanciu, službu a voľný termín, bez telefonátu.</span></li>
                            <li className="flex gap-3"><Check size={18} className="text-teal shrink-0 mt-0.5" /><span>V „Mojej ceste“ vidí, kde v procese je, a pokyny pred návštevou.</span></li>
                            <li className="flex gap-3"><Check size={18} className="text-teal shrink-0 mt-0.5" /><span>Tím vidí rezerváciu v Ordevia CRM a vie, odkiaľ pacient prišiel.</span></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12">
                    <p className="text-center font-kanit text-xl font-semibold mb-6">Sekcia „Pre dlhší život“ na domovskej obrazovke pacienta</p>
                    <div className="grid md:grid-cols-3 gap-4">
                        {MODULY.map((m) => (
                            <div key={m.nazov} className="glass rounded-2xl p-6 border border-white/5 flex flex-col gap-2">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-lg font-semibold font-kanit">{m.nazov}</p>
                                    <span className={`text-xs font-semibold font-kanit px-3 py-1 rounded-full whitespace-nowrap ${m.stav === 'V aplikácii' ? 'bg-[#4CADB6] text-[#041D2C]' : 'bg-[#E3E8EA] text-[#4F5E66]'}`}>{m.stav}</span>
                                </div>
                                <p className="text-sm font-stolzl text-white/60 leading-relaxed">{m.popis}</p>
                                {m.note && <p className="text-xs font-stolzl text-white/45 mt-auto">{m.note}</p>}
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-xs text-white/45 font-stolzl mt-4">
                        Predávate a fakturujete vy, podľa vlastného cenníka. Objednanie k lekárovi nikdy nezávisí od kúpy programu. Do reklamných systémov nejdú diagnózy ani zoznamy pacientov.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mt-8">
                    <a href={ORDEVIA.connectDemoUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-[#041D2C] px-5 py-3 text-sm font-semibold font-kanit" style={{ color: '#FAFAF8', textDecoration: 'none' }}>
                        Vyskúšať Conect v mobile <ArrowRight size={16} />
                    </a>
                    <Link href={ORDEVIA.servicePath} className="inline-flex items-center gap-2 rounded-xl border border-[#041D2C]/20 px-5 py-3 text-sm font-semibold font-kanit" style={{ textDecoration: 'none' }}>
                        Viac o Ordevii
                    </Link>
                </div>
            </div>
        </section>
    );
}

/**
 * Poradie po previerke 7. 12. 2026: výzva → kalkulačka → zdroje príjmu → pravidlá
 * (všetko v `lead`, hneď pod úvodom), mapa vzťahov a Ordevia ostávajú v `extra`.
 */
function Lead() {
    return (
        <>
            <UvodnaVyzva />
            <Ekonomika />
            <SedemZdrojov />
            <Pravidla />
        </>
    );
}

function Extra() {
    return (
        <>
            <PrijmyMapa />
            <OrdeviaConect />
        </>
    );
}

export default function SamoplatcovskeContent() {
    return (
        <PillarPage
            breadcrumbs={trail('/business-partner/samoplatcovske-sluzby')}
            badge="Business partner · Samoplatcovské služby"
            image={{ src: '/images/business-partner/samoplatcovske-sluzby.webp', alt: 'Lekár meria pacientke tlak v ambulancii' }}
            title="Príjmy ambulancie, ktoré neurčuje poisťovňa"
            subtitle="Sedem zdrojov príjmu s cenami zo slovenských cenníkov a s pravidlami, čo obstojí a čo nie. Z hodín a pacientov, ktorých už máte."
            lead={<Lead />}
            intro={{
                heading: <>Na rast nepotrebujete vždy <span className="text-gradient">viac pacientov.</span></>,
                text: 'Niekedy stačí lepšie využiť služby, ktoré už dnes viete poskytnúť, a pacientov, ktorých už máte. Spolu vyberieme jednu službu, overíme, kto ju platí a či ju smiete účtovať, spočítame, čo vám z návštevy zostane, a bod zvratu. Až potom ju ponúkneme pacientom alebo firmám.',
            }}
            audience={[
                ['Ambulancia s poradňou alebo terapeutom', 'Programy na niekoľko mesiacov a voľný kalendár konkrétneho odborníka, napríklad nutričného terapeuta.'],
                ['Špecialista s vlastným vybavením', 'Napríklad dermatoskopia, záťažové vyšetrenie, fyzioterapia či dentálna hygiena s jasnou cenou a rozsahom.'],
                ['Všeobecný lekár s voľnou kapacitou', 'Diagnostické balíčky na žiadosť, pracovné prehliadky pre miestne firmy a posudky na konkrétny účel.'],
            ]}
            steps={[
                { title: 'Vstupná konzultácia', detail: 'Váš cenník, náklady a voľné termíny.', output: 'Zoznam podkladov', who: 'Osobný partner' },
                { title: 'Analýza', detail: 'Najviac tri služby: čas, príspevok, lokálne ceny a platiteľ.', output: 'Karta služby s bodom zvratu', who: 'Osobný partner, analytik' },
                { title: 'Zavedenie', detail: 'Text na web, služba v Ordevii, pokyny pre pacienta, scenár pre sestru.', output: 'Služba pripravená na ponuku', who: '+ tím ambulancie' },
                { title: 'Vyhodnotenie', detail: 'Dopyty, absolvované návštevy, obsadenosť a príspevok.', output: 'Rozhodnutie pokračovať alebo zastaviť', who: 'Osobný partner' },
            ]}
            services={[
                { icon: <FileText size={22} />, title: 'Karta služby', text: 'Názov, účel, kto ju vykoná, rozsah a výluky, platiteľ, cena, doklad a dátum revízie.' },
                { icon: <Wallet size={22} />, title: 'Príspevok a bod zvratu', text: 'Koľko zostane z jednej návštevy a koľko návštev mesačne služba potrebuje.' },
                { icon: <Building2 size={22} />, title: 'Ponuka pre firmy', text: 'Jednostranová ponuka, profil vhodnej firmy a skúšobný blok pracovných prehliadok.' },
                { icon: <Mail size={22} />, title: 'Ponuka vlastným pacientom', text: 'Len pacientom so súhlasom, oddelene od pripomienok starostlivosti a nikdy podľa diagnózy.' },
            ]}
            extra={<Extra />}
            example={{
                label: 'Modelová situácia',
                text: 'Všeobecný lekár má popoludní dve voľné hodiny a v okolí výrobnú firmu, ktorá posiela zamestnancov na prehliadky inam. Overíme kategóriu prác a jeho kompetenciu, porovnáme ceny v kraji a spočítame príspevok z návštevy. Firme pripravíme ponuku skúšobného bloku a po troch mesiacoch podľa čísel rozhodneme, či pokračovať.',
            }}
            outputs={[
                'Služby zoradené podľa príspevku a voľnej kapacity',
                'Karta služby s platiteľom, cenou a bodom zvratu',
                'Služba na webe a v Ordevii, pokyny pre pacienta a scenár pre sestru',
                'Mesačný prehľad návštev a príspevku',
            ]}
            links={[
                { label: 'Efektívna ambulancia', text: 'Procesy, tím, vyťaženie hodín a čísla praxe.', href: '/business-partner/efektivna-a-ziskova-ambulancia' },
                { label: 'Databáza pacientov', text: 'Kedy sa kartotéka mení na aktívum.', href: '/blog/databaza-pacientov-aktivum' },
                { label: 'Ordinačný index', text: 'Mapa ambulancie a plán ďalších krokov.', href: '/ordinacny-index' },
            ]}
            legal="Ceny v príkladoch pochádzajú z verejných cenníkov ambulancií a z anonymizovaného cenníka všeobecnej ambulancie. Modelové výpočty nie sú výsledkom konkrétnej ambulancie. Oprávnenosť úhrady posudzuje poskytovateľ pri každej službe zvlášť, sporné položky pred zverejnením s poisťovňou alebo právnikom. Cenník poskytovateľ zverejňuje a jeho zmeny oznamuje samosprávnemu kraju."
            cta={{
                title: 'Prejdite cenník s konzultantom',
                description: 'Prejdeme váš cenník, náklady a voľné termíny. Vyberieme jednu službu a ukážeme vám, koľko návštev potrebuje na pokrytie nákladov. 30 minút, bezplatne a nezáväzne.',
                buttonText: 'Dohodnúť vstupnú konzultáciu',
            }}
        />
    );
}
