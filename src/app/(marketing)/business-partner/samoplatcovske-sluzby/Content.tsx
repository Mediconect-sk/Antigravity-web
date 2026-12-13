'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PillarPage from '@/components/PillarPage';
import PrijmyMapa from '@/components/PrijmyMapa';
import MagicalButton from '@/components/MagicalButton';
import {
    HeartPulse, FileText, Users, Mail,
    Check, X, Search, CalendarCheck, Stethoscope, Repeat, ArrowRight, ArrowDown,
} from 'lucide-react';
import { trail, ORDEVIA, FINANCE_DISCLOSURE } from '@/lib/seo';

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
 * v modelových kartách nižšie: 10 nových pacientov mesačne × 195 €, v udržaní
 * 40 € za kontrolu, po troch mesiacoch pribúda 10 pacientov mesačne. Bez nákladov
 * a bez liekov (pokyn Viktora: počíta sa len čistá hodnota balíčkov služieb).
 */
const GRAF = [1, 2, 3, 4, 5, 6].map((m) => ({ m, program: 1950, udrzanie: Math.max(0, m - 3) * 10 * 40 }));

function PrijemGraf() {
    const max = 3300;
    const H = 170;
    const barW = 34;
    const gap = 22;
    return (
        <figure className="h-full flex flex-col">
            <figcaption className="text-xs font-bold uppercase tracking-widest font-kanit" style={{ color: '#88D5DB' }}>Príjem z balíčkov mesačne</figcaption>
            <p className="text-4xl font-bold font-kanit mt-2" style={{ color: '#FAFAF8' }}>{eur(GRAF[5].program + GRAF[5].udrzanie)}</p>
            <p className="text-sm font-stolzl" style={{ color: 'rgba(250,250,248,0.65)' }}>v 6. mesiaci programu</p>
            <svg viewBox={`0 0 ${6 * (barW + gap)} ${H + 26}`} className="w-full mt-6" role="img" aria-label="Mesačný príjem z balíčkov rastie z 1 950 € na 3 150 € za šesť mesiacov">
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
            <p className="text-[11px] font-stolzl mt-auto pt-4" style={{ color: 'rgba(250,250,248,0.45)' }}>Ilustračný model: 10 nových pacientov mesačne po 195 €, kontrola v udržaní 40 €. Len služby ambulancie, bez liekov. Nie je to prognóza.</p>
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

/* ---------- 1b. Prečo tento program patrí lekárovi ---------- */

const LEKAR_VIE = [
    'Posúdiť, prečo pacient priberá. Hmotnosť môže ovplyvňovať ochorenie alebo liek, ktorý pacient užíva, a to sa z jedálnička nevyčíta.',
    'Predpísať vyšetrenia, ktoré pri zdravotnej indikácii hradí poisťovňa, a vyhodnotiť ich v súvislosti s ostatnými ochoreniami pacienta, napríklad tlakom alebo cukrovkou.',
    'Zodpovedať za postup a zapísať ho do dokumentácie, v ktorej už pacienta pozná.',
    'Rozhodnúť o liečbe, ak je indikovaná.',
];

function PrecoLekar() {
    return (
        <section id="preco-lekar" className="py-16 relative z-10">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="rounded-[2rem] p-8 lg:p-12" style={{ backgroundColor: '#041D2C', color: '#FAFAF8' }}>
                    <span className="text-sm font-bold uppercase tracking-widest block mb-3 font-kanit" style={{ color: '#88D5DB' }}>Prečo to patrí lekárovi</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-6" style={{ color: '#FAFAF8' }}>Pacienta nezíska ten, kto ho lieči, ale ten, kto ho osloví prvý.</h2>
                    <div className="grid lg:grid-cols-2 gap-10">
                        <div className="space-y-4 font-stolzl leading-relaxed" style={{ color: 'rgba(250,250,248,0.85)' }}>
                            <p>Komerčné výživové poradne to vedia: majú jasný balík, cenu a objednanie cez web. Pacient, ktorý mohol ostať vo vašej ambulancii, odchádza tam. Podľa verejných cenníkov platí za takýto program stovky eur.</p>
                            <p>Jedno však nevedia ponúknuť. <strong style={{ color: '#88D5DB' }}>Nie sú lekári.</strong></p>
                            <p>Čo ambulancii chýba, nie je odbornosť. Chýba balík: program s jasným obsahom a cenou, objednanie bez telefonátu, nutričný terapeut po boku a kontroly, ktoré nikto nezabudne dohodnúť.</p>
                            <p>Pacient potom nemusí platiť poradni za to, čo mu môže zabezpečiť vlastný lekár. A lekár si nechá pacienta, ktorého by inak stratil.</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold font-kanit mb-4" style={{ color: '#88D5DB' }}>Čo vie len lekár</p>
                            <ul className="space-y-4">
                                {LEKAR_VIE.map((t) => (
                                    <li key={t} className="flex gap-3 font-stolzl leading-relaxed" style={{ color: 'rgba(250,250,248,0.85)' }}>
                                        <Check size={20} className="shrink-0 mt-1" style={{ color: '#4CADB6' }} aria-hidden />
                                        <span>{t}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <p className="text-[11px] font-stolzl mt-8" style={{ color: 'rgba(250,250,248,0.45)' }}>Porovnanie je ilustračné, vychádza z verejne dostupných cenníkov komerčných poradní.</p>
                </div>
            </div>
        </section>
    );
}

/* ---------- 2. Cesta pacienta: sedem služieb ---------- */

// Obrázky: diagnostika, doplnky a partneri sú fotky, ktoré web už používa
// (public/images/affiliate, business-partner); liečba obezity, výživové poradenstvo
// a pohybová terapia sú z Viktorových prezentácií. Infúzna terapia: Unsplash, Marcelo Leal,
// photo-1516574187841-cb9cc2ca948b (licencia Unsplash). InfuziaObrazok ostáva ako náhrada.
type Zastavka = { img?: string; alt: string; title: string; text: string; note: string; soon?: boolean };

const CESTA_PACIENTA: Zastavka[] = [
    { img: '/images/affiliate/diagnostika.webp', alt: 'Laboratórium so skúmavkami a mikroskopom', title: 'Diagnostika', text: 'Vstupné vyšetrenie a laboratórium na začiatku programu aj počas neho. Balíček vyšetrení na žiadosť pacienta.', note: 'balíček od 35 € + laboratórium' },
    { img: '/images/samoplatcovske/liecba-obezity.webp', alt: 'Zeleninový šalát, jablká a krajčírsky meter', title: 'Liečba obezity', text: 'Program na 3 alebo 6 mesiacov: úvodná konzultácia, plán a kontroly u lekára. Aj sprevádzanie farmakoterapie, ktorú pacient hradí sám.', note: 'obsah a cenu určuje lekár' },
    { img: '/images/samoplatcovske/vyzivove-poradenstvo.webp', alt: 'Nutričná terapeutka sa rozpráva s pacientkou', title: 'Výživové poradenstvo', text: 'Stretnutia s nutričným terapeutom z partnerskej siete Mediconectu. Ambulancia ho nemusí zamestnať.', note: 'na trhu 75 € vstup · 40 € kontrola' },
    { img: '/images/samoplatcovske/pohybova-terapia.webp', alt: 'Muž na prechádzke v parku', title: 'Pohybová terapia', text: 'Plán pohybu prispôsobený zdravotnému stavu a hmotnosti pacienta, s fyzioterapeutom alebo trénerom.', note: 'na trhu 50 € vstup · 40 € ďalšia terapia' },
    { img: '/images/affiliate/produkty.webp', alt: 'Fľaštičky s doplnkami výživy a zelené listy', title: 'Doplnky výživy', text: 'Overené doplnky od zmluvného dodávateľa. Pacient si ich objedná sám, ambulancia nič neskladuje.', note: 'bez práce pre ambulanciu' },
    { img: '/images/samoplatcovske/infuzna-terapia.webp', alt: 'Infúzny vak na stojane', title: 'Infúzna terapia', text: 'Na žiadosť pacienta, po posúdení lekárom. Poisťovňa ju nehradí.', note: '30 – 200 €' },
    { img: '/images/business-partner/financovanie-podnikania.webp', alt: 'Podpis zmluvy pri stole', title: 'Komerčné poistenie', text: 'Pripoistenie a financovanie liečby pre pacienta. Rieši ho Mediconect ako registrovaný finančný agent, ambulancia s tým nemá prácu.', note: 'mimo ambulancie' },
];

function InfuziaObrazok() {
    return (
        <div className="w-full h-full grid place-items-center" style={{ background: 'linear-gradient(135deg, #D7EEF0 0%, #A9DCE1 100%)' }}>
            <svg viewBox="0 0 120 120" className="h-[70%]" aria-hidden>
                <line x1="60" y1="6" x2="60" y2="18" stroke="#041D2C" strokeWidth="3" strokeLinecap="round" />
                <rect x="34" y="18" width="52" height="58" rx="12" fill="#FAFAF8" stroke="#041D2C" strokeWidth="3" />
                <rect x="38" y="44" width="44" height="28" rx="8" fill="#4CADB6" />
                <line x1="46" y1="30" x2="74" y2="30" stroke="#041D2C" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="46" y1="37" x2="66" y2="37" stroke="#041D2C" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M60 76 v10" stroke="#041D2C" strokeWidth="3" strokeLinecap="round" />
                <rect x="54" y="86" width="12" height="10" rx="3" fill="#FAFAF8" stroke="#041D2C" strokeWidth="2.5" />
                <path d="M60 96 C60 108, 84 104, 92 114" fill="none" stroke="#041D2C" strokeWidth="3" strokeLinecap="round" />
                <circle cx="60" cy="101" r="2.5" fill="#4CADB6" />
            </svg>
        </div>
    );
}

function CestaPacienta() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Cesta pacienta</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Pacient s hmotnosťou nepotrebuje jednu radu. Potrebuje cestu.</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Sedem služieb nadväzuje na seba. Lekár vedie liečbu, zvyšok zabezpečia partneri cez Mediconect a pacient ostáva vo vašej starostlivosti mesiace.
                    </p>
                </div>
                <ol className="relative">
                    <div aria-hidden className="absolute top-0 bottom-0 left-5 lg:left-1/2 w-px lg:-translate-x-1/2" style={{ background: 'linear-gradient(#4CADB6, rgba(76,173,182,0.15))' }} />
                    {CESTA_PACIENTA.map((z, i) => {
                        const vlavo = i % 2 === 0;
                        return (
                            <li key={z.title} className="relative pl-16 lg:pl-0 pb-10 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-16">
                                <span className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-6 w-10 h-10 rounded-full grid place-items-center font-kanit font-bold text-sm z-10" style={{ background: '#041D2C', color: '#88D5DB', boxShadow: '0 0 0 6px rgba(76,173,182,0.18)' }}>{i + 1}</span>
                                <div className={`glass rounded-3xl border border-white/5 overflow-hidden flex flex-col sm:flex-row ${vlavo ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
                                    <div className="relative sm:w-44 shrink-0 aspect-[16/9] sm:aspect-auto sm:min-h-[180px]">
                                        {z.img
                                            ? <Image src={z.img} alt={z.alt} fill sizes="(min-width: 640px) 176px, 100vw" className="object-cover" />
                                            : <InfuziaObrazok />}
                                    </div>
                                    <div className="p-5 flex flex-col gap-2">
                                        <p className="text-lg font-semibold font-kanit leading-snug">
                                            {z.title}
                                            {z.soon && <span className="ml-2 align-middle text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#E3E8EA] text-[#4F5E66]">pripravujeme</span>}
                                        </p>
                                        <p className="text-sm text-white/60 font-stolzl leading-relaxed">{z.text}</p>
                                        <p className="mt-auto pt-1 text-sm font-semibold font-kanit text-teal">{z.note}</p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
                <p className="text-xs text-white/45 font-stolzl mt-8 text-center">
                    Ceny: verejné cenníky polikliniky (nutričná konzultácia) a fyzioterapie (november 2026) a anonymizovaný cenník všeobecnej ambulancie (9/2026). Konečné ceny určuje cenník ambulancie.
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
    // 6 % z 2 000 = 120 pacientov ročne = 10 mesačne, rovnako ako graf a modelové karty.
    const [podiel, setPodiel] = useState(6);
    const [cena, setCena] = useState(195);
    const pacienti = Math.round((kmen * podiel) / 100);
    const prijem = pacienti * cena;
    return (
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <div className="glass rounded-3xl p-7 border border-white/5 space-y-6">
                <Pole label="Pacienti v kmeni" value={kmen} onChange={setKmen} suffix="" min={500} max={5000} step={100} />
                <Pole label="Vstúpi do programu ročne" value={podiel} onChange={setPodiel} suffix="%" min={1} max={15} step={1} />
                <Pole label="Cena balíčka služieb" value={cena} onChange={setCena} suffix="€" min={50} max={600} step={5} />
            </div>
            <div className="rounded-3xl p-7 bg-[#041D2C] text-[#FAFAF8] flex flex-col">
                <p className="text-[#88D5DB] text-xs font-bold uppercase tracking-widest font-kanit">Program za rok · ilustračný model</p>
                <p className="text-sm text-[#FAFAF8]/70 font-stolzl mt-6">Príjem z balíčkov služieb</p>
                <p className="text-5xl font-bold font-kanit mt-1">{eur(prijem)}</p>
                <div className="grid grid-cols-2 gap-3 mt-6 text-sm font-stolzl">
                    <div><span className="text-[#FAFAF8]/60 block">Pacienti v programe</span><span className="text-lg font-semibold font-kanit">{pacienti.toLocaleString('sk-SK')}</span></div>
                    <div><span className="text-[#FAFAF8]/60 block">Mesačne</span><span className="text-lg font-semibold font-kanit">{eur(prijem / 12)}</span></div>
                </div>
                <p className="text-xs text-[#FAFAF8]/55 font-stolzl mt-auto pt-6">
                    Hodnoty si dosaďte vlastné. Nie je to prognóza ani sľub výsledku. Počíta sa len čistá hodnota balíčkov služieb ambulancie, bez liekov, ktoré si pacient hradí sám, a bez udržiavacích kontrol po programe.
                </p>
            </div>
        </div>
    );
}

type Model = { name: string; service: string; price: number; count: number; countLabel: string };
const MODELS: Model[] = [
    { name: 'Program · 3 mesiace', service: 'konzultácie, terapeut, kontroly', price: 195, count: 10, countLabel: 'Pri 10 nových pacientoch mesačne' },
    { name: 'Udržanie po programe', service: 'mesačná kontrola', price: 40, count: 30, countLabel: 'Pri 30 pacientoch v udržaní' },
];

function ModelCard({ m }: { m: Model }) {
    return (
        <div className="glass rounded-3xl p-6 border border-white/5 flex flex-col gap-3">
            <span className="text-teal text-xs font-bold uppercase tracking-widest font-kanit">{m.name}</span>
            <p className="text-lg font-semibold font-kanit">{m.service} · {eur(m.price)}</p>
            <p className="text-sm font-stolzl text-white/60">{m.countLabel}: <strong className="font-kanit text-white text-xl">{eur(m.price * m.count)}</strong> mesačne.</p>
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
                        Počíta sa čistá hodnota balíčkov služieb, lieky si pacient hradí sám. Posuňte čísla a pozrite sa, čo urobí program za rok.
                    </p>
                </div>
                <Kalkulacka />
                <div className="grid md:grid-cols-2 gap-5 mt-6">
                    {MODELS.map((m) => <ModelCard key={m.name} m={m} />)}
                </div>
                <p className="text-center text-xs text-white/45 font-stolzl mt-4">
                    Modelové príklady pri voľnej kapacite, bez DPH. Cena programu 195 € je súčet verejných cien nutričnej konzultácie (vstup 75 € a tri kontroly po 40 €); cenu kontroly 40 € určuje rovnaký cenník. Ak je kalendár plný, odpočítava sa aj výkon, ktorý nový termín vytlačí.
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
    'Odporúčanie partnera alebo doplnku podľa úsudku lekára',
];
const NEOBSTOJI = [
    'Poplatok za vyšetrenie či predpis, ktoré hradí poisťovňa, aj pri obezite',
    'Propagácia konkrétneho lieku verejnosti',
    'Zdravotné tvrdenia o doplnkoch nad rámec povolených',
    'Objednanie k lekárovi podmienené programom',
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
    { nazov: 'Výživa a pohyb', popis: 'Jedálniček a plán pohybu od nutričného terapeuta a fyzioterapeuta, prispôsobené zdravotnému stavu a cieľu pacienta. Kontroly plánu každé 4 až 6 týždňov, aby sa dal udržať aj po programe.', stav: '', note: 'Terapeuti z partnerskej siete Mediconectu.' },
    { nazov: 'Prevencia+', popis: 'Balíčky vyšetrení nad rámec hradenej prevencie: rozšírené laboratórium, EKG s popisom a konzultácia výsledkov s lekárom. Pacient si termín objedná online.', stav: '', note: 'Obsah a cenu balíčka určuje lekár.' },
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
                                    {m.stav && <span className="text-xs font-semibold font-kanit px-3 py-1 rounded-full whitespace-nowrap bg-[#4CADB6] text-[#041D2C]">{m.stav}</span>}
                                </div>
                                <p className="text-sm font-stolzl text-white/60 leading-relaxed">{m.popis}</p>
                                {m.note && <p className="text-xs font-stolzl text-white/45 mt-auto">{m.note}</p>}
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-xs text-white/45 font-stolzl mt-4">
                        Objednanie k lekárovi nikdy nezávisí od programu. Do reklamných systémov nejdú diagnózy, hmotnosť ani zoznamy pacientov.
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

/** Poradie: výzva → prečo hmotnosť → cesta pacienta (7 služieb) → kalkulačka → pravidlá (lead), mapa a Ordevia v `extra`. */
function Lead() {
    return (
        <>
            <UvodnaVyzva />
            <PrecoHmotnost />
            <PrecoLekar />
            <CestaPacienta />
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
            subtitle="Diagnostika, liečba obezity, výživové poradenstvo, pohybová terapia, doplnky výživy, infúzna terapia a komerčné poistenie v jednom programe. Lekár vedie liečbu. Terapeuta, partnerov, zmluvy a aplikáciu zabezpečíme my."
            lead={<Lead />}
            intro={{
                heading: <>Netreba viac pacientov. Treba <span className="text-gradient">program, v ktorom ostanú.</span></>,
                text: 'Pacient s nadváhou dnes odchádza s radou a vráti sa o rok s tým istým problémom. V programe príde na konzultáciu, stretne sa s terapeutom, chodí na kontroly a ostane mesiace. Spolu zostavíme obsah a cenu, overíme hranicu voči hradenej starostlivosti a spočítame príjem z balíčkov služieb.',
            }}
            audience={[
                ['Všeobecný lekár', 'Pacienti s nadváhou sú vo vašom kmeni už dnes a s hmotnosťou by išli najskôr za vami.'],
                ['Internista, diabetológ, endokrinológ', 'Pacienti, ktorým predpisujete lieky na obezitu a ktorí hľadajú sprevádzanie a plán.'],
                ['Ambulancia s infúznou miestnosťou', 'Voľné kapacity sestry a priestoru pre infúznu terapiu na žiadosť pacienta.'],
            ]}
            steps={[
                { title: 'Vstupná konzultácia', detail: 'Váš kmeň, kapacita, ceny a čo už poskytujete.', output: 'Zoznam podkladov', who: 'Osobný partner' },
                { title: 'Návrh programu', detail: 'Obsah, cena, balíčky na 3 a 6 mesiacov, hranica voči hradenej starostlivosti.', output: 'Karta programu s cenou a príjmom', who: 'Osobný partner, analytik' },
                { title: 'Zavedenie', detail: 'DPIA a zmluva, terapeut zo siete, modul Zdravá hmotnosť v Ordevii, scenár pre sestru.', output: 'Program pripravený na prvých pacientov', who: '+ tím ambulancie' },
                { title: 'Vyhodnotenie', detail: 'Pacienti v programe, udržanie a príjem z balíčkov.', output: 'Rozhodnutie pokračovať alebo upraviť', who: 'Osobný partner' },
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
                text: 'Všeobecná lekárka má v kmeni pacientov, ktorí sa pýtajú na injekcie na chudnutie, a nemá čas ich sprevádzať. Zostavíme program na 3 mesiace: úvodná konzultácia a kontroly u nej, dve stretnutia s nutričným terapeutom zo siete, plán a termíny v aplikácii. Obsah a cenu určí ona. Po troch mesiacoch podľa čísel rozhodneme, či program rozšíriť o udržanie.',
            }}
            outputs={[
                'Program s obsahom, cenou a hranicou voči hradenej starostlivosti',
                'Nutričný terapeut zo siete a zmluva s ambulanciou',
                'Modul Zdravá hmotnosť v Ordevii, pokyny pre pacienta a scenár pre sestru',
                'Mesačný prehľad pacientov v programe a príjmu z balíčkov',
            ]}
            links={[
                { label: 'Efektívna ambulancia', text: 'Procesy, tím, vyťaženie hodín a čísla praxe.', href: '/business-partner/efektivna-a-ziskova-ambulancia' },
                { label: 'Databáza pacientov', text: 'Kedy sa kartotéka mení na aktívum.', href: '/blog/databaza-pacientov-aktivum' },
                { label: 'Ordinačný index', text: 'Mapa ambulancie a plán ďalších krokov.', href: '/ordinacny-index' },
            ]}
            legal={"Ceny v príkladoch pochádzajú z verejných cenníkov a z anonymizovaného cenníka všeobecnej ambulancie. Modelové výpočty nie sú výsledkom konkrétnej ambulancie. Základné vyšetrenie a liečbu obezity hradí poisťovňa; platený program musí obsahovať služby nad jej rámec. Konkrétne lieky ani doplnky so zdravotnými tvrdeniami sa verejnosti nepropagujú. Cenník poskytovateľ zverejňuje a jeho zmeny oznamuje samosprávnemu kraju. Komerčné poistenie: " + FINANCE_DISCLOSURE}
            cta={{
                title: 'Zostavme váš program',
                description: 'Prejdeme váš kmeň, kapacitu a ceny. Navrhneme program a ukážeme, aký príjem z balíčkov môže priniesť. 30 minút, bezplatne a nezáväzne.',
                buttonText: 'Dohodnúť vstupnú konzultáciu',
            }}
        />
    );
}
