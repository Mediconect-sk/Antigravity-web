'use client';

import React from 'react';
import {
    ArrowRight, ArrowDown, AlertTriangle, Stethoscope, FileText, SearchCheck, Banknote, Check, X,
    BarChart3, Receipt, CalendarClock, Workflow, Users, ClipboardList, Database, LineChart, ChevronDown,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { UHRADY_FAQ } from './faq';

/**
 * Doplnkové bloky stránky Efektívna a zisková ambulancia (ťažisko: úhrady od poisťovní):
 * schéma úniku úhrad, kde hľadáme, čo sľubujeme a čo nie, ďalšie oblasti, časté otázky.
 * Všetok obsah je v HTML hneď (details/summary), bez čísel a sľubov výsledku.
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

const FLOW = [
    { icon: <Stethoscope size={26} />, title: 'Výkon', text: 'v ambulancii', leakTitle: 'Chýba výkon alebo kód', leak: 'Odvedená práca sa nezapíše, a tak sa ani nevykáže.' },
    { icon: <FileText size={26} />, title: 'Vykázanie', text: 'dávka poisťovni', leakTitle: 'Chybný údaj', leak: 'Nesprávny kód výkonu, diagnóza alebo údaje poistenca.' },
    { icon: <SearchCheck size={26} />, title: 'Kontrola poisťovne', text: 'revízia dávky', leakTitle: 'Zamietnuté riadky', leak: 'Poisťovňa výkon neuzná alebo ho vráti.' },
    { icon: <Banknote size={26} />, title: 'Úhrada', text: 'platba na účet', leakTitle: 'Neopravené', leak: 'Oprava sa nepodá včas, a tak sa neuhradí ani to, čo sa dalo.' },
];

/** Schéma „Kde sa strácajú úhrady“ – ide pod hlavičku. */
export function UhradyDiagram() {
    return (
        <section className="py-16 relative z-10" aria-labelledby="kde-unikaju">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <Head
                    eyebrow="Kde sa strácajú úhrady"
                    title={<span id="kde-unikaju">Cesta výkonu k úhrade má <span className="text-gradient">štyri miesta úniku.</span></span>}
                    text="Odvedená práca ešte neznamená uhradenú. Medzi výkonom a platbou sú štyri kroky a v každom sa dá prísť o peniaze, ktoré ambulancii patria."
                />
                <ol className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-5">
                    {FLOW.map((s, i) => (
                        <motion.li key={s.title} {...fade} className="flex flex-col items-stretch">
                            <div className="glass rounded-2xl border border-white/10 p-5 text-center flex flex-col items-center relative">
                                <span className="w-14 h-14 rounded-2xl bg-teal/10 border border-teal/30 text-teal flex items-center justify-center mb-3">{s.icon}</span>
                                <h3 className="text-[#041D2C] font-semibold font-kanit text-lg">{s.title}</h3>
                                <p className="text-white/50 text-sm font-stolzl">{s.text}</p>
                                {i < FLOW.length - 1 && (
                                    <ArrowRight size={20} aria-hidden className="hidden lg:block absolute -right-[18px] top-1/2 -translate-y-1/2 text-teal z-10" />
                                )}
                            </div>
                            <ArrowDown size={18} aria-hidden className="mx-auto my-2 text-white/30" />
                            <div className="rounded-2xl border border-dashed border-[#B45309]/40 bg-[#B45309]/5 p-5 flex-1">
                                <span className="flex items-center gap-2 text-[#9A4508] font-semibold font-kanit mb-1">
                                    <AlertTriangle size={16} aria-hidden /> {s.leakTitle}
                                </span>
                                <p className="text-white/60 text-sm font-stolzl leading-relaxed">{s.leak}</p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
                <motion.div {...fade} className="mt-6 rounded-2xl bg-teal/10 border border-teal/30 px-6 py-4 text-center">
                    <p className="text-[#041D2C] font-semibold font-kanit">Kontrola vykazovania a úhrad pokrýva všetky štyri kroky.</p>
                </motion.div>
            </div>
        </section>
    );
}

const WHERE = [
    'Nezapísané alebo nevykázané výkony',
    'Chybný kód výkonu',
    'Chýbajúca alebo nesprávna diagnóza',
    'Nesprávne údaje o poistencovi',
    'Dávka podaná nesprávnej poisťovni',
    'Prekročené limity a regulácie',
    'Zmeškaná lehota na opravu alebo opätovné podanie',
];

const PROMISES_YES = [
    'Vykazujeme len výkony, ktoré boli skutočne poskytnuté a sú zdokumentované.',
    'Kontrolu robíme na anonymizovanej vzorke alebo priamo u vás.',
    'S údajmi o pacientoch pracujeme len na základe zmluvy o spracúvaní osobných údajov.',
    'Dostanete zoznam zistených chýb a konkrétny návrh opráv.',
];

const PROMISES_NO = [
    'Nesľubujeme konkrétnu sumu ani zvýšenie úhrad o určité percento.',
    'Nenavádzame k vykazovaniu výkonov, ktoré neboli poskytnuté.',
    'Nie sme advokátska kancelária. Spory s poisťovňou posudzuje advokát.',
];

const OTHER_AREAS = [
    { icon: <BarChart3 size={20} />, title: 'Ekonomika ambulancie', text: 'Náklady, príjmy, kapitácia a výkony v jednom prehľade.' },
    { icon: <Receipt size={20} />, title: 'Cenník a doplnkové služby', text: 'Ktoré služby sa oplatia a ako ich ponúknuť eticky.' },
    { icon: <CalendarClock size={20} />, title: 'Vyťaženie hodín a prístrojov', text: 'Riadenie toku pacientov namiesto pasívneho čakania.' },
    { icon: <Workflow size={20} />, title: 'Procesy a role', text: 'Kto čo robí, od recepcie po lekára.' },
    { icon: <Users size={20} />, title: 'Nábor a zaškolenie', text: 'Sestra a recepcia, ktoré vedia, čo majú robiť.' },
    { icon: <ClipboardList size={20} />, title: 'Administratíva a GDPR', text: 'Menej papierovania a poriadok v dokumentácii.' },
    { icon: <Database size={20} />, title: 'Databáza pacientov ako aktívum', text: 'Z kartotéky aktívna databáza.' },
    { icon: <LineChart size={20} />, title: 'Kľúčové čísla ambulancie', text: 'Ukazovatele zrozumiteľne na jednom mieste.' },
];

/** Bloky pod „Čo konkrétne robíme“: kde hľadáme, hranice služby, ďalšie oblasti, časté otázky. */
export default function UhradyExtra() {
    return (
        <>
            {/* Kde hľadáme + čo sľubujeme */}
            <section className="py-16 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <motion.div {...fade} className="glass rounded-3xl p-8 border border-white/5">
                        <span className="text-teal text-xs font-bold uppercase tracking-widest block mb-2 font-kanit">Kde hľadáme</span>
                        <h2 className="text-2xl font-bold font-kanit mb-5">Typické miesta, kde ambulancia prichádza o úhrady</h2>
                        <ul className="space-y-3">
                            {WHERE.map((w) => (
                                <li key={w} className="flex gap-3 items-start text-white/80 font-stolzl">
                                    <SearchCheck size={18} className="text-teal shrink-0 mt-0.5" aria-hidden /> {w}
                                </li>
                            ))}
                        </ul>
                        <p className="text-white/45 text-sm font-stolzl mt-5 leading-relaxed">
                            Poisťovňa môže vykázané výkony kontrolovať aj spätne. Preto nehľadáme len stratené úhrady, ale aj miesta, kde sa dá vykazovanie zjednodušiť a zosúladiť s pravidlami.
                        </p>
                    </motion.div>
                    <motion.div {...fade} className="glass rounded-3xl p-8 border border-teal/20">
                        <span className="text-teal text-xs font-bold uppercase tracking-widest block mb-2 font-kanit">Naše pravidlá</span>
                        <h2 className="text-2xl font-bold font-kanit mb-5">Čo sľubujeme a čo nie</h2>
                        <ul className="space-y-3">
                            {PROMISES_YES.map((p) => (
                                <li key={p} className="flex gap-3 items-start text-white/80 font-stolzl">
                                    <Check size={18} className="text-teal shrink-0 mt-0.5" aria-hidden /> {p}
                                </li>
                            ))}
                            {PROMISES_NO.map((p) => (
                                <li key={p} className="flex gap-3 items-start text-white/60 font-stolzl">
                                    <X size={18} className="text-[#9A4508] shrink-0 mt-0.5" aria-hidden /> {p}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* Ďalšie oblasti efektívnej ambulancie */}
            <section className="py-16 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <Head
                        eyebrow="Ďalšie oblasti"
                        title={<>Efektívna ambulancia je viac než <span className="text-gradient">úhrady</span></>}
                        text="Ak sa pri kontrole ukáže, že problém je inde, rovnako pomáhame s procesmi, tímom a číslami ambulancie."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {OTHER_AREAS.map((a) => (
                            <motion.div key={a.title} {...fade} className="glass rounded-2xl p-5 border border-white/5">
                                <span className="inline-flex w-9 h-9 mb-3 rounded-lg bg-teal/10 text-teal items-center justify-center">{a.icon}</span>
                                <h3 className="text-[#041D2C] font-semibold font-kanit mb-1">{a.title}</h3>
                                <p className="text-white/50 text-sm font-stolzl leading-relaxed">{a.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Časté otázky – obsah je v HTML vždy */}
            <section className="py-16 relative z-10" aria-labelledby="casto-kladene-otazky">
                <div className="max-w-4xl mx-auto px-6 lg:px-8">
                    <Head eyebrow="Časté otázky" title={<span id="casto-kladene-otazky">Čo sa lekári pýtajú pred začiatkom</span>} />
                    <div className="flex flex-col gap-3">
                        {UHRADY_FAQ.map((f) => (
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
