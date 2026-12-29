'use client';

import React from 'react';
import {
    Building, ShieldCheck, Users, Truck, Laptop, Handshake, Landmark, Umbrella, Lock, ScrollText, Globe,
    ArrowRightLeft, CalendarClock, LogOut, Scale, FileSignature, Database, Check, Info, ChevronDown, ArrowDown,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PRAVNE_FAQ } from './faq';

/**
 * Sekcia „Právna imunita ambulancie“ na stránke Právne služby: mapa zmluvných vzťahov,
 * čo advokát posudzuje, čo dostanete a blok „Na rovinu“, časté otázky.
 * Všetok obsah je v HTML hneď (details/summary). Bez čísel, cien a sľubov výsledku.
 * Právne posúdenie robí advokát, Mediconect koordinuje.
 */

const fade = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5 },
};

function Head({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
    return (
        <div className="text-center mb-12">
            <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">{eyebrow}</span>
            <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">{title}</h2>
            {text && <p className="text-white/55 max-w-3xl mx-auto font-stolzl leading-relaxed">{text}</p>}
        </div>
    );
}

const MAP = [
    { icon: <Building size={22} />, label: 'Nájom priestorov' },
    { icon: <ShieldCheck size={22} />, label: 'Zdravotné poisťovne' },
    { icon: <Users size={22} />, label: 'Zamestnanci' },
    { icon: <Truck size={22} />, label: 'Dodávatelia a servis' },
    { icon: <Laptop size={22} />, label: 'Softvér a IT' },
    { icon: <Handshake size={22} />, label: 'Spoločníci a holding' },
    { icon: <Landmark size={22} />, label: 'Banka a lízing' },
    { icon: <Umbrella size={22} />, label: 'Poistenie' },
    { icon: <Lock size={22} />, label: 'Pacienti a GDPR' },
    { icon: <ScrollText size={22} />, label: 'Obchodné podmienky' },
    { icon: <Globe size={22} />, label: 'Obsah webu' },
    { icon: <ArrowRightLeft size={22} />, label: 'Nástupca praxe' },
];

const REVIEWED = [
    { group: 'V každej zmluve', items: [
    { icon: <CalendarClock size={22} />, title: 'Lehoty a predĺženia', text: 'Kedy zmluva končí a čo sa stane, ak ju nevypoviete včas.' },
    { icon: <LogOut size={22} />, title: 'Výpoveď a odstúpenie', text: 'Za akých podmienok sa z nej dá vystúpiť a čo to stojí.' },
    { icon: <Scale size={22} />, title: 'Zmluvné pokuty a ručenie', text: 'Za čo ručíte, aj osobným majetkom.' },
    { icon: <ArrowRightLeft size={22} />, title: 'Prechod pri predaji praxe', text: 'Či zmluvy, napríklad nájom a zamestnanci, prejdú na nástupcu.' },
    { icon: <ShieldCheck size={22} />, title: 'Zodpovednosť', text: 'Kto za čo zodpovedá, ak nastane škoda.' },
    { icon: <Lock size={22} />, title: 'Osobné údaje', text: 'Zmluvy s dodávateľmi, cez ktorých prechádzajú údaje pacientov.' },
    ] },
    { group: 'Tri oblasti, ktoré sa často prehliadajú', items: [
    { icon: <ScrollText size={22} />, title: 'Obchodné podmienky', text: 'Podmienky samoplatcovských služieb, objednávania a storna, cenník a reklamácie. Aby ste sa na ne mohli v spore oprieť.' },
    { icon: <Globe size={22} />, title: 'Obsah webu', text: 'Informácie o prevádzkovateľovi, osobné údaje a cookies, pravidlá propagácie zdravotných služieb a práva k textom, fotografiám aj samotnému webu.' },
    { icon: <Database size={22} />, title: 'Dodávatelia softvéru', text: 'Licencie ambulantného a účtovného softvéru: komu patria dáta, čo sa stane pri ukončení, dostupnosť služby a zodpovednosť pri úniku údajov.' },
    ] },
];

const GET = [
    'Prehľad zmlúv a termínov na jednom mieste, ktorý advokát skontroluje',
    'Právne stanovisko advokáta k rizikovým miestam',
    'Zoznam krokov v poradí dôležitosti',
];

const NOT = [
    'Právne služby sami neposkytujeme, robí ich advokát na základe zmluvy priamo s vami',
    'Výsledok rokovania ani sporu nezaručujeme',
    'Text na tejto stránke je všeobecná informácia, nie právna rada',
];

export default function PravneExtra() {
    return (
        <>
            <section id="pravna-imunita" className="py-16 relative z-10 scroll-mt-24" aria-labelledby="pravna-imunita-nadpis">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <Head
                        eyebrow="Právna imunita ambulancie"
                        title={<span id="pravna-imunita-nadpis">Čo ste podpísali, o tom by ste mali <span className="text-gradient">vedieť.</span></span>}
                        text="Mnohí lekári riešia zmluvy raz, pri podpise. Potom ležia v šuplíku, kým nepríde výpoveď nájmu, spor so zamestnancom alebo kupec praxe, ktorý sa pýta na každú z nich. Právna imunita ambulancie je stav, keď viete, čo máte podpísané, čo vás kedy zaväzuje a čo robiť, keď druhá strana dohodu poruší."
                    />
                    <motion.p {...fade} className="max-w-3xl mx-auto mb-12 rounded-2xl bg-teal/10 border border-teal/30 px-6 py-4 text-center text-[#041D2C] font-stolzl leading-relaxed">
                        Nejde o beztrestnosť ani o záruku výsledku sporu. Ide o odolnosť: aby jedna nevhodne podpísaná zmluva neohrozila celú prax.
                    </motion.p>

                    {/* Mapa zmluvných vzťahov */}
                    <motion.div {...fade} className="max-w-5xl mx-auto">
                        <div className="rounded-2xl bg-[#0A2B40] border border-white/10 px-6 py-5 text-center max-w-md mx-auto">
                            <p className="text-[#fff] font-semibold font-kanit text-lg">Ambulancia</p>
                            <p className="text-[#88D5DB] text-sm font-stolzl">každý vzťah stojí na zmluve alebo podmienkach</p>
                        </div>
                        <ArrowDown size={22} aria-hidden className="mx-auto my-3 text-teal" />
                        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {MAP.map((m) => (
                                <li key={m.label} className="glass rounded-2xl border border-white/10 p-4 flex items-center gap-3">
                                    <span className="w-10 h-10 shrink-0 rounded-xl bg-teal/10 border border-teal/30 text-teal flex items-center justify-center">{m.icon}</span>
                                    <span className="text-[#041D2C] font-semibold font-kanit text-sm leading-snug">{m.label}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            <section className="py-16 relative z-10" aria-labelledby="co-advokat-posudzuje">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <Head
                        eyebrow="Posúdenie existujúcich zmlúv"
                        title={<span id="co-advokat-posudzuje">Čo advokát posudzuje</span>}
                        text="Advokát číta zmluvy ako celok, lebo na seba často nadväzujú: nájom, poisťovne, zamestnanci aj financovanie."
                    />
                    {REVIEWED.map((g) => (
                        <div key={g.group} className="mb-10 last:mb-0">
                            <h3 className="text-[#041D2C] font-semibold font-kanit text-xl mb-5">{g.group}</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {g.items.map((r) => (
                                    <motion.div key={r.title} {...fade} className="glass rounded-2xl p-6 border border-white/5">
                                        <span className="inline-flex w-11 h-11 mb-4 rounded-xl bg-teal/10 text-teal items-center justify-center">{r.icon}</span>
                                        <h4 className="text-[#041D2C] font-semibold font-kanit text-lg mb-2">{r.title}</h4>
                                        <p className="text-white/55 text-sm font-stolzl leading-relaxed">{r.text}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-12 relative z-10">
                <div className="max-w-5xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-5">
                    <motion.div {...fade} className="glass rounded-2xl p-7 border border-teal/20">
                        <h3 className="flex items-center gap-2 text-[#041D2C] font-semibold font-kanit text-lg mb-4">
                            <FileSignature size={20} className="text-teal" aria-hidden /> Čo dostanete
                        </h3>
                        <ul className="space-y-3">
                            {GET.map((g) => (
                                <li key={g} className="flex gap-3 items-start text-white/70 font-stolzl">
                                    <Check size={18} className="text-teal shrink-0 mt-0.5" aria-hidden /> {g}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div {...fade} className="glass rounded-2xl p-7 border border-white/10">
                        <h3 className="flex items-center gap-2 text-[#041D2C] font-semibold font-kanit text-lg mb-4">
                            <Info size={20} className="text-teal" aria-hidden /> Na rovinu
                        </h3>
                        <ul className="space-y-3">
                            {NOT.map((n) => (
                                <li key={n} className="flex gap-3 items-start text-white/60 font-stolzl">
                                    <Info size={18} className="text-teal shrink-0 mt-0.5" aria-hidden /> {n}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            <section className="py-16 relative z-10" aria-labelledby="pravne-faq">
                <div className="max-w-4xl mx-auto px-6 lg:px-8">
                    <Head eyebrow="Časté otázky" title={<span id="pravne-faq">Čo sa lekári pýtajú pred začiatkom</span>} />
                    <div className="flex flex-col gap-3">
                        {PRAVNE_FAQ.map((f) => (
                            <details key={f.question} className="glass rounded-2xl border border-white/10 group">
                                <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-4 font-medium font-kanit [&::-webkit-details-marker]:hidden">
                                    {f.question}
                                    <ChevronDown size={18} aria-hidden className="shrink-0 text-teal transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="px-5 pb-5 text-white/65 font-stolzl leading-relaxed">{f.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
