'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PillarPage from '@/components/PillarPage';
import PrijmyMapa from '@/components/PrijmyMapa';
import MagicalButton from '@/components/MagicalButton';
import {
    HeartPulse, Apple, Pill, Droplet, Handshake, FileText, Users, Mail,
    Check, X, Search, CalendarCheck, Stethoscope, Repeat, ArrowRight, ArrowDown,
} from 'lucide-react';
import { trail, ORDEVIA } from '@/lib/seo';

/**
 * Business partner → Samoplatcovské služby.
 *
 * Od 7. 12. 2026 (pokyn Viktora) je stránka postavená na piatich službách, ktoré
 * na seba nadväzujú: liečba obezity, výživové poradenstvo, doplnky výživy,
 * infúzna terapia a overení partneri. Pracovné prehliadky, posudky a cestovná
 * medicína zo stránky vypadli – kampane sa na nich nestavajú.
 *
 * Podklady: prezentácie „Príjmy ambulancie mimo poisťovne“ v4 a „Zdravá hmotnosť“,
 * anonymizovaný cenník všeobecnej ambulancie (9/2026), verejný cenník polikliniky
 * (nutričná konzultácia 75 € / 40 €), Ipsos (59 % s nadváhou alebo obezitou),
 * noviny.sk (lieky na obezitu 100 – 400 € mesačne, poisťovne ich nepreplácajú).
 *
 * Tvrdenia o Ordevii len podľa ORDEVIA.md (tabuľka 4). Doplnky výživy v aplikácii
 * a overení partneri ešte nie sú spustení, preto štítok „pripravujeme“.
 * Ceny Mediconectu ani rozpočty na reklamu sa nezverejňujú. Názvy liekov sa
 * neuvádzajú (reklama na lieky na predpis verejnosti nie je dovolená).
 */

const eur = (n: number) => `${Math.round(n).toLocaleString('sk-SK')} €`;
const openContact = () => window.dispatchEvent(new Event('open_contact_modal'));

/* ---------- 0. Výzva hneď pod úvodom ---------- */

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

/* ---------- 1. Prečo práve hmotnosť ---------- */

const FAKTY = [
    { cislo: '59 %', text: 'Slovákov má nadváhu alebo obezitu. Ak by hľadali pomoc, najčastejšie by išli k všeobecnému lekárovi.', zdroj: 'Ipsos, prieskum citovaný na noviny.sk' },
    { cislo: '100 – 400 €', text: 'mesačne platia pacienti za moderné lieky na obezitu. Poisťovne ich pri obezite nepreplácajú.', zdroj: 'noviny.sk' },
    { cislo: 'lekár', text: 'musí liečbu indikovať a sledovať. Pacient, ktorý už platí za liek, hľadá aj sprevádzanie.', zdroj: 'noviny.sk' },
];

/**
 * Graf namiesto fotografie (pokyn Viktora 7. 12. 2026): mesačný príjem z programu
 * rastie, lebo pacienti po programe ostávajú v udržaní. Čísla sú tie isté ako
 * v modelových kartách nižšie: 10 nových pacientov mesačne × 100 €, v udržaní
 * 30 € z kontroly, po troch mesiacoch pribúda 10 pacientov mesačne.
 */
const GRAF = [1, 2, 3, 4, 5, 6].map((m) => ({ m, program: 1000, udrzanie: Math.max(0, m - 3) * 10 * 30 }));

function PrijemGraf() {
    const max = 2000;
    const H = 170;
    const barW = 34;
    const gap = 22;
    return (
        <figure className="h-full flex flex-col">
            <figcaption className="text-xs font-bold uppercase tracking-widest font-kanit" style={{ color: '#88D5DB' }}>Čo vám zostane mesačne</figcaption>
            <p className="text-4xl font-bold font-kanit mt-2" style={{ color: '#FAFAF8' }}>{eur(GRAF[5].program + GRAF[5].udrzanie)}</p>
            <p className="text-sm font-stolzl" style={{ color: 'rgba(250,250,248,0.65)' }}>v 6. mesiaci programu</p>
            <svg viewBox={`0 0 ${6 * (barW + gap)} ${H + 26}`} className="w-full mt-6" role="img" aria-label="Mesačný príjem z programu rastie zo 1 000 € na 1 900 € za šesť mesiacov">
                {[0.5, 1].map((t) => (
                    <line key={t} x1="0" x2={6 * (barW + gap)} y1={H - H * t} y2={H - H * t} stroke="rgba(250,250,248,0.12)" strokeDasharray="3 4" />
                ))}
                {GRAF.map((d, i) => {
                    const x = i * (barW + gap) + gap / 2;
                    const hp = (d.program / max) * H;
                    const hu = (d.udrzanie / max) * H;
                    return (
                        <g key={d.m}>
                            <rect x={x} y={H - hp} width={barW} height={hp} rx="4" fill="#4CADB6" />
                            {hu > 0 && <rect x={x} y={H - hp - hu - 2} width={barW} height={hu} rx="4" fill="#88D5DB" />}
                            <text x={x + barW / 2} y={H + 18} textAnchor="middle" fontSize="12" fill="rgba(250,250,248,0.6)">{d.m}. m</text>
                        </g>
                    );
                })}
            </svg>
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-xs font-stolzl" style={{ color: 'rgba(250,250,248,0.75)' }}>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ background: '#4CADB6' }} />noví pacienti v programe</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ background: '#88D5DB' }} />pacienti v udržaní</span>
            </div>
            <p className="text-[11px] font-stolzl mt-auto pt-4" style={{ color: 'rgba(250,250,248,0.45)' }}>Ilustračný model: 10 nových pacientov mesačne, z programu zostane 100 €, z kontroly v udržaní 30 €. Nie je to prognóza.</p>
        </figure>
    );
}

function PrecoHmotnost() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="rounded-[2rem] overflow-hidden grid lg:grid-cols-5" style={{ backgroundColor: '#041D2C', color: '#FAFAF8' }}>
                    <div className="lg:col-span-2 p-8 lg:p-10 lg:border-r" style={{ backgroundColor: '#0B2B3D', borderColor: 'rgba(136,213,219,0.15)' }}>
                        <PrijemGraf />
                    </div>
                    <div className="lg:col-span-3 p-8 lg:p-12">
                        <span className="text-sm font-bold uppercase tracking-widest block mb-3 font-kanit" style={{ color: '#88D5DB' }}>Prečo práve hmotnosť</span>
                        <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-8" style={{ color: '#FAFAF8' }}>Pacienti už platia. Otázka je, komu.</h2>
                        <div className="grid sm:grid-cols-3 gap-6">
                            {FAKTY.map((f) => (
                                <div key={f.cislo}>
                                    <p className="text-3xl font-bold font-kanit" style={{ color: '#88D5DB' }}>{f.cislo}</p>
                                    <p className="text-sm font-stolzl mt-2 leading-relaxed" style={{ color: 'rgba(250,250,248,0.8)' }}>{f.text}</p>
                                    <p className="text-[11px] font-stolzl mt-2" style={{ color: 'rgba(250,250,248,0.45)' }}>Zdroj: {f.zdroj}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ---------- 2. Päť služieb, jeden program ---------- */

type Sluzba = { icon: React.ReactNode; title: string; text: string; price: string; soon?: boolean };

const SLUZBY: Sluzba[] = [
    { icon: <HeartPulse size={20} />, title: 'Liečba obezity', text: 'Program na 3 alebo 6 mesiacov: úvodná konzultácia, plán, kontroly. Aj sprevádzanie farmakoterapie, ktorú pacient hradí sám.', price: 'cena podľa vášho cenníka' },
    { icon: <Apple size={20} />, title: 'Výživové poradenstvo', text: 'Stretnutia s nutričným terapeutom z partnerskej siete Mediconectu. Netreba ho zamestnať.', price: 'na trhu 75 € vstup · 40 € kontrola' },
    { icon: <Droplet size={20} />, title: 'Infúzna terapia', text: 'Na žiadosť pacienta, po posúdení lekárom. Poisťovňa ju nehradí.', price: '30 – 200 €' },
    { icon: <Pill size={20} />, title: 'Doplnky výživy', text: 'Pacient si ich objedná sám. Ambulancia nič neskladuje a za odporúčanie neberie províziu.', price: 'bez práce pre ambulanciu', soon: true },
    { icon: <Handshake size={20} />, title: 'Overení partneri', text: 'Služby, ktoré ambulancia sama neposkytuje. Partnerov vyberá lekár, podmienky sú písomné a vopred.', price: 'zmluvy drží Mediconect', soon: true },
];

function PatSluzieb() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Jeden program, päť služieb</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Pacient s hmotnosťou nepotrebuje jednu radu. Potrebuje cestu.</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Služby na seba nadväzujú. Pacient príde na konzultáciu a ostane v programe mesiace, nie jednu návštevu.
                    </p>
                </div>
                <div className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div aria-hidden className="hidden lg:block absolute top-[42px] left-[10%] right-[10%] h-px bg-[#4CADB6]/40" />
                    {SLUZBY.map((s, i) => (
                        <div key={s.title} className={`relative glass rounded-2xl p-6 border flex flex-col gap-3 ${i === 0 ? 'border-[#4CADB6]' : 'border-white/5'}`}>
                            <span className="relative w-11 h-11 rounded-xl bg-[#4CADB6] text-[#041D2C] grid place-items-center">{s.icon}</span>
                            <p className="text-lg font-semibold font-kanit leading-snug">
                                {s.title}
                                {s.soon && <span className="ml-2 align-middle text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#E3E8EA] text-[#4F5E66]">pripravujeme</span>}
                            </p>
                            <p className="text-sm text-white/55 font-stolzl leading-relaxed">{s.text}</p>
                            <p className="mt-auto text-sm font-semibold font-kanit text-teal">{s.price}</p>
                        </div>
                    ))}
                </div>
                <p className="text-xs text-white/45 font-stolzl mt-4 text-center">
                    Ceny: verejný cenník polikliniky (nutričná konzultácia, november 2026) a anonymizovaný cenník všeobecnej ambulancie (9/2026). Vaše ceny určuje váš cenník.
                </p>
            </div>
        </section>
    );
}

/* ---------- 3. Kalkulačka a modelové príklady ---------- */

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
    const [podiel, setPodiel] = useState(3);
    const [cena, setCena] = useState(195);
    const [naklady, setNaklady] = useState(95);
    const pacienti = Math.round((kmen * podiel) / 100);
    const trzby = pacienti * cena;
    const zostane = pacienti * Math.max(cena - naklady, 0);
    const nakladyRok = trzby - zostane;
    const pct = trzby > 0 ? Math.round((nakladyRok / trzby) * 100) : 0;
    return (
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <div className="glass rounded-3xl p-7 border border-white/5 space-y-6">
                <Pole label="Pacienti v kmeni" value={kmen} onChange={setKmen} suffix="" min={500} max={5000} step={100} />
                <Pole label="Vstúpi do programu ročne" value={podiel} onChange={setPodiel} suffix="%" min={1} max={15} step={1} />
                <Pole label="Cena programu" value={cena} onChange={setCena} suffix="€" min={50} max={600} step={5} />
                <Pole label="Priame náklady na pacienta (terapeut, materiál)" value={naklady} onChange={(n) => setNaklady(Math.min(n, cena))} suffix="€" min={0} max={400} step={5} />
            </div>
            <div className="rounded-3xl p-7 bg-[#041D2C] text-[#FAFAF8] flex flex-col">
                <p className="text-[#88D5DB] text-xs font-bold uppercase tracking-widest font-kanit">Program za rok · ilustračný model</p>
                <p className="text-sm text-[#FAFAF8]/70 font-stolzl mt-6">Zostane vám po priamych nákladoch</p>
                <p className="text-5xl font-bold font-kanit mt-1">{eur(zostane)}</p>
                <div className="flex h-4 rounded-full overflow-hidden mt-6">
                    <div className="bg-[#7F959D]" style={{ width: `${pct}%` }} />
                    <div className="bg-[#4CADB6]" style={{ width: `${100 - pct}%` }} />
                </div>
                <div className="grid grid-cols-3 gap-3 mt-6 text-sm font-stolzl">
                    <div><span className="text-[#FAFAF8]/60 block">Pacienti v programe</span><span className="text-lg font-semibold font-kanit">{pacienti.toLocaleString('sk-SK')}</span></div>
                    <div><span className="text-[#FAFAF8]/60 block">Tržby</span><span className="text-lg font-semibold font-kanit">{eur(trzby)}</span></div>
                    <div><span className="text-[#FAFAF8]/60 block">Priame náklady</span><span className="text-lg font-semibold font-kanit">{eur(nakladyRok)}</span></div>
                </div>
                <p className="text-xs text-[#FAFAF8]/55 font-stolzl mt-auto pt-6">
                    Hodnoty si dosaďte vlastné. Nie je to prognóza ani sľub výsledku. Model nezahŕňa udržiavacie kontroly po programe, fixné náklady, dane ani obmedzenia kapacity.
                </p>
            </div>
        </div>
    );
}

type Model = { name: string; service: string; price: number; cost: number; count: number; countLabel: string };
const MODELS: Model[] = [
    { name: 'Program · 3 mesiace', service: 'konzultácie, terapeut, kontroly', price: 195, cost: 95, count: 10, countLabel: 'Pri 10 nových pacientoch mesačne' },
    { name: 'Udržanie po programe', service: 'mesačná kontrola', price: 40, cost: 10, count: 30, countLabel: 'Pri 30 pacientoch v udržaní' },
];

function ModelCard({ m }: { m: Model }) {
    const zostane = m.price - m.cost;
    const costPct = Math.round((m.cost / m.price) * 100);
    return (
        <div className="glass rounded-3xl p-6 border border-white/5 flex flex-col gap-4">
            <div>
                <span className="text-teal text-xs font-bold uppercase tracking-widest font-kanit">{m.name}</span>
                <p className="text-lg font-semibold font-kanit mt-1">{m.service} · {eur(m.price)}</p>
            </div>
            <div className="flex h-11 rounded-xl overflow-hidden text-sm font-semibold font-kanit">
                <div className="flex items-center justify-center bg-[#D9DEE1] text-[#2E3C44]" style={{ width: `${Math.max(costPct, 22)}%` }}>náklady {eur(m.cost)}</div>
                <div className="flex items-center justify-center bg-[#4CADB6] text-[#041D2C]" style={{ width: `${100 - Math.max(costPct, 22)}%` }}>zostane {eur(zostane)}</div>
            </div>
            <p className="text-sm font-stolzl text-white/60">{m.countLabel} vám zostane <strong className="font-kanit text-white">{eur(zostane * m.count)}</strong> mesačne.</p>
        </div>
    );
}

function Ekonomika() {
    return (
        <section id="kalkulacka" className="py-16 relative z-10 scroll-mt-24">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Potenciál vášho kmeňa</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Program prináša príjem mesiace, nie jednu návštevu</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Rozhoduje, čo vám zostane po priamych nákladoch. Posuňte čísla a pozrite sa, čo urobí program za rok.
                    </p>
                </div>
                <Kalkulacka />
                <div className="grid md:grid-cols-2 gap-5 mt-6">
                    {MODELS.map((m) => <ModelCard key={m.name} m={m} />)}
                </div>
                <p className="text-center text-xs text-white/45 font-stolzl mt-4">
                    Modelové príklady pri voľnej kapacite, bez DPH. Cena programu 195 € je súčet verejných cien nutričnej konzultácie (vstup 75 € a tri kontroly po 40 €); cenu kontroly 40 € určuje rovnaký cenník. Priame náklady sú pracovný predpoklad. Ak je kalendár plný, odpočítava sa aj výkon, ktorý nový termín vytlačí.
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

/* ---------- 4. Čo obstojí a čo nie ---------- */

const OBSTOJI = [
    'Program nad rámec hradenej starostlivosti: dlhšie konzultácie, plán, stretnutia s terapeutom, kontroly a sledovanie v aplikácii',
    'Výživové poradenstvo na žiadosť pacienta bez indikácie lekára',
    'Infúzna terapia na žiadosť pacienta, po posúdení lekárom',
    'Sprevádzanie liečby, ktorú pacient hradí sám, s jasným obsahom a cenou',
    'Odporúčanie partnera alebo doplnku podľa úsudku lekára, bez provízie',
];
const NEOBSTOJI = [
    'Poplatok za vyšetrenie či predpis, ktoré hradí poisťovňa, aj pri obezite',
    'Provízia lekárovi za odporúčanie doplnku, lieku alebo partnera',
    'Propagácia konkrétneho lieku verejnosti',
    'Zdravotné tvrdenia o doplnkoch nad rámec povolených',
    'Objednanie k lekárovi podmienené kúpou programu',
];

function Pravidla() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Pravidlá</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Čo obstojí a čo nie</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Platí sa za službu nad rámec hradenej starostlivosti, nie za prístup k lekárovi.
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
                    Obezita je diagnóza: základné vyšetrenie a predpis hradí poisťovňa. Platený program musí obsahovať to, čo je nad rámec. Zdroj: Pažitný, Kandilaki a kol.: Priame platby u špecialistov (2025); zákony č. 576, 577 a 578/2004 Z. z.; nariadenie (ES) č. 1924/2006 o zdravotných tvrdeniach. Konkrétny obsah programu overte pred zverejnením s právnikom.
                </p>
            </div>
        </section>
    );
}

/* ---------- 5. Ordevia Conect u pacienta ---------- */

const CESTA = [
    { icon: <Search size={14} />, krok: 'Zistí', dnes: 'rada pri bežnej návšteve', ordevia: 'kalkulačka a krátky dotazník v telefóne' },
    { icon: <CalendarCheck size={14} />, krok: 'Objedná sa', dnes: 'telefonát v ordinačných hodinách', ordevia: 'konzultácia online, bez účtu a hesla' },
    { icon: <FileText size={14} />, krok: 'Program', dnes: 'bez plánu a termínov', ordevia: '3 alebo 6 mesiacov s cenou z vášho cenníka' },
    { icon: <Stethoscope size={14} />, krok: 'Kontroly', dnes: 'pacient sa nevráti', ordevia: 'termíny a pokyny v „Mojej ceste“' },
    { icon: <Repeat size={14} />, krok: 'Udržanie', dnes: 'nikto ho nepozve', ordevia: 'pozvánka na kontrolu (pripravujeme)' },
];

const MODULY = [
    { nazov: 'Zdravá hmotnosť', popis: 'Kalkulačka v telefóne, ktorá nič neukladá, a objednanie konzultácie u vás. Program na 3 alebo 6 mesiacov za cenu z vášho cenníka.', stav: 'V aplikácii', note: 'V ambulancii sa zapína po podpise DPIA a zmluvy o spracúvaní.' },
    { nazov: 'Výživa a pohyb', popis: 'Plán stravy a pohybu, ktorý sa dá udržať.', stav: 'Pripravujeme', note: '' },
    { nazov: 'Prevencia+', popis: 'Preventívne prehliadky a balíčky na jednom mieste.', stav: 'Pripravujeme', note: '' },
];

function OrdeviaConect() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Ordevia Conect · pre pacienta</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Pacient vidí cenu aj celý plán dopredu</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Program pacient nájde a objedná v Ordevia Conect, váš tím ho vedie v Ordevia CRM.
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
                        <h3 className="text-2xl font-bold font-kanit mt-2 mb-4">Konzultácia, program a kontroly v jednom telefóne</h3>
                        <ul className="space-y-3 font-stolzl text-white/70">
                            <li className="flex gap-3"><Check size={18} className="text-teal shrink-0 mt-0.5" /><span>Pacient si spočíta BMI v telefóne a objedná sa na konzultáciu u vás, bez telefonátu.</span></li>
                            <li className="flex gap-3"><Check size={18} className="text-teal shrink-0 mt-0.5" /><span>V „Mojej ceste“ vidí, kde v programe je, a pokyny pred kontrolou.</span></li>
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
                        Predávate a fakturujete vy, podľa vlastného cenníka. Objednanie k lekárovi nikdy nezávisí od kúpy programu. Do reklamných systémov nejdú diagnózy, hmotnosť ani zoznamy pacientov.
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

/** Poradie: výzva → prečo hmotnosť → päť služieb → kalkulačka → pravidlá (lead), mapa a Ordevia v `extra`. */
function Lead() {
    return (
        <>
            <UvodnaVyzva />
            <PrecoHmotnost />
            <PatSluzieb />
            <Ekonomika />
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
            title="Príjmy ambulancie, ktoré neurčuje poisťovňa"
            subtitle="Liečba obezity, výživové poradenstvo, infúzna terapia, doplnky výživy a overení partneri v jednom programe. Predávate a fakturujete vy. Terapeuta, zmluvy a aplikáciu dodáme."
            lead={<Lead />}
            intro={{
                heading: <>Netreba viac pacientov. Treba <span className="text-gradient">program, v ktorom ostanú.</span></>,
                text: 'Pacient s nadváhou dnes odchádza s radou a vráti sa o rok s tým istým problémom. V programe príde na konzultáciu, stretne sa s terapeutom, chodí na kontroly a ostane mesiace. Spolu zostavíme obsah a cenu, overíme hranicu voči hradenej starostlivosti a spočítame, čo vám z pacienta zostane.',
            }}
            audience={[
                ['Všeobecný lekár', 'Pacienti s nadváhou sú vo vašom kmeni už dnes a s hmotnosťou by išli najskôr za vami.'],
                ['Internista, diabetológ, endokrinológ', 'Pacienti, ktorým predpisujete lieky na obezitu a ktorí hľadajú sprevádzanie a plán.'],
                ['Ambulancia s infúznou miestnosťou', 'Voľné kapacity sestry a priestoru pre infúznu terapiu na žiadosť pacienta.'],
            ]}
            steps={[
                { title: 'Vstupná konzultácia', detail: 'Váš kmeň, kapacita, ceny a čo už poskytujete.', output: 'Zoznam podkladov', who: 'Osobný partner' },
                { title: 'Návrh programu', detail: 'Obsah, cena, balíčky na 3 a 6 mesiacov, hranica voči hradenej starostlivosti.', output: 'Karta programu s cenou a bodom zvratu', who: 'Osobný partner, analytik' },
                { title: 'Zavedenie', detail: 'DPIA a zmluva, terapeut zo siete, modul Zdravá hmotnosť v Ordevii, scenár pre sestru.', output: 'Program pripravený na prvých pacientov', who: '+ tím ambulancie' },
                { title: 'Vyhodnotenie', detail: 'Pacienti v programe, udržanie a čo zostalo po nákladoch.', output: 'Rozhodnutie pokračovať alebo upraviť', who: 'Osobný partner' },
            ]}
            services={[
                { icon: <HeartPulse size={22} />, title: 'Program na mieru', text: 'Obsah, cena a balíčky na 3 a 6 mesiacov podľa vašej odbornosti a kapacity.' },
                { icon: <Users size={22} />, title: 'Terapeut zo siete', text: 'Nutričný terapeut z partnerskej siete Mediconectu, zmluva priamo s ambulanciou.' },
                { icon: <FileText size={22} />, title: 'DPIA a zmluvy', text: 'Šablóny posúdenia vplyvu, zmluvy o spracúvaní a podmienky s partnermi pripravíme my.' },
                { icon: <Mail size={22} />, title: 'Pozvánka vlastným pacientom', text: 'Len pacientom so súhlasom, oddelene od pripomienok starostlivosti a nikdy podľa diagnózy.' },
            ]}
            extra={<Extra />}
            example={{
                label: 'Modelová situácia',
                text: 'Všeobecná lekárka má v kmeni pacientov, ktorí sa pýtajú na injekcie na chudnutie, a nemá čas ich sprevádzať. Zostavíme program na 3 mesiace: úvodná konzultácia a kontroly u nej, dve stretnutia s nutričným terapeutom zo siete, plán a termíny v aplikácii. Cenu určí ona a fakturuje ambulancia. Po troch mesiacoch podľa čísel rozhodneme, či program rozšíriť o udržanie.',
            }}
            outputs={[
                'Program s obsahom, cenou a hranicou voči hradenej starostlivosti',
                'Nutričný terapeut zo siete a zmluva s ambulanciou',
                'Modul Zdravá hmotnosť v Ordevii, pokyny pre pacienta a scenár pre sestru',
                'Mesačný prehľad pacientov v programe a toho, čo zostalo',
            ]}
            links={[
                { label: 'Efektívna ambulancia', text: 'Procesy, tím, vyťaženie hodín a čísla praxe.', href: '/business-partner/efektivna-a-ziskova-ambulancia' },
                { label: 'Databáza pacientov', text: 'Kedy sa kartotéka mení na aktívum.', href: '/blog/databaza-pacientov-aktivum' },
                { label: 'Ordinačný index', text: 'Mapa ambulancie a plán ďalších krokov.', href: '/ordinacny-index' },
            ]}
            legal="Ceny v príkladoch pochádzajú z verejných cenníkov a z anonymizovaného cenníka všeobecnej ambulancie. Modelové výpočty nie sú výsledkom konkrétnej ambulancie. Základné vyšetrenie a liečbu obezity hradí poisťovňa; platený program musí obsahovať služby nad jej rámec. Lekár za odporúčanie doplnku, lieku ani partnera neberie províziu. Konkrétne lieky ani doplnky so zdravotnými tvrdeniami sa verejnosti nepropagujú. Cenník poskytovateľ zverejňuje a jeho zmeny oznamuje samosprávnemu kraju."
            cta={{
                title: 'Zostavme váš program',
                description: 'Prejdeme váš kmeň, kapacitu a ceny. Navrhneme program a ukážeme, koľko pacientov potrebuje na pokrytie nákladov. 30 minút, bezplatne a nezáväzne.',
                buttonText: 'Dohodnúť vstupnú konzultáciu',
            }}
        />
    );
}
