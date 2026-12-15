'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { HandHeart, Users, Landmark, Scale, Globe2, Briefcase, UserCheck, Quote } from 'lucide-react';

/**
 * Nadačné a zverenecké schémy – doplnková sekcia stránky.
 *
 * Právny základ (overené, 12/2026): slovenské právo zverenecký fond (trust) nepozná;
 * upravuje ho český Občiansky zákonník (zákon č. 89/2012 Zb., § 1448 a nasl.). Slovenská
 * nadácia (zákon č. 34/2002 Z. z.) je združenie majetku na verejnoprospešný účel.
 * Preto sú formy rozdelené podľa cieľa, nie podľa „ponuky“. Bez daňových či ochranných
 * sľubov, bez konkrétnych jurisdikcií a partnerov – formu vždy posúdi advokát.
 */

const fade = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5 },
};

const ROLES = [
    { icon: <Briefcase size={20} />, title: 'Zakladateľ', text: 'Vloží majetok a určí pravidlá.' },
    { icon: <Scale size={20} />, title: 'Správca', text: 'Majetok spravuje podľa štatútu.' },
    { icon: <UserCheck size={20} />, title: 'Oprávnená osoba', text: 'Má z majetku úžitok – deti, rodina, účel.' },
];

export function NadacieSekcia() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* 1. Formy podľa cieľa */}
                <div className="text-center mb-12">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Ktorá forma, kde a prečo</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">
                        Rôzne ciele, <span className="text-gradient">rôzne formy</span>
                    </h2>
                    <p className="text-white/55 max-w-3xl mx-auto font-stolzl leading-relaxed">
                        Nie každá forma je dostupná v slovenskom práve. Preto najprv určíme, čo chce rodina dosiahnuť – a až potom, ktorou cestou.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-4">
                    <motion.div {...fade} className="glass rounded-2xl p-7 border border-white/10 flex flex-col">
                        <span className="flex items-center gap-2 text-white/45 text-xs font-bold uppercase tracking-widest font-kanit">
                            <HandHeart size={16} className="text-teal" /> Cieľ: verejnoprospešný účel
                        </span>
                        <h3 className="font-kanit font-semibold text-white text-xl mt-2 mb-3">Nadácia</h3>
                        <p className="text-white/60 text-sm font-stolzl leading-relaxed mb-4">
                            Slovenská forma pre majetok venovaný zmysluplnej veci. Podľa zákona č. 34/2002 Z. z. je nadácia účelové združenie majetku na podporu verejnoprospešného účelu a zapisuje sa do registra mimovládnych neziskových organizácií.
                        </p>
                        <span className="mt-auto inline-flex self-start rounded-full border border-teal/40 bg-teal/[0.06] px-3 py-1 text-xs text-white/70 font-stolzl">
                            Slovensko
                        </span>
                    </motion.div>

                    <motion.div {...fade} className="rounded-2xl p-7 border border-teal/40 bg-teal/[0.06] flex flex-col">
                        <span className="flex items-center gap-2 text-teal text-xs font-bold uppercase tracking-widest font-kanit">
                            <Users size={16} /> Cieľ: rodina a nástupníctvo
                        </span>
                        <h3 className="font-kanit font-semibold text-white text-xl mt-2 mb-3">Zverenecký fond, trust, zahraničné formy</h3>
                        <ul className="space-y-3 text-white/60 text-sm font-stolzl leading-relaxed mb-4">
                            <li>
                                <strong className="text-white/85">Zverenecký fond</strong> slovenské právo nepozná. Upravuje ho český Občiansky zákonník (zákon č. 89/2012 Zb.) a slovenskí klienti ho môžu využiť cez českého správcu.
                            </li>
                            <li>
                                <strong className="text-white/85">Trust a zahraničné nadácie či rodinné fondy</strong> prichádzajú do úvahy, ak domáce možnosti nestačia – s ďalšími povinnosťami a dopadmi.
                            </li>
                        </ul>
                        <span className="mt-auto inline-flex items-center gap-2 self-start rounded-full border border-teal/40 px-3 py-1 text-xs text-white/70 font-stolzl">
                            <Globe2 size={14} className="text-teal" /> Česko a zahraničie
                        </span>
                    </motion.div>
                </div>
                <p className="text-center text-white/40 text-xs font-stolzl mb-16">
                    Prípustnosť, daňové dopady a hlásacie povinnosti vždy posúdi advokát a váš daňový poradca – v oboch krajinách, ak ide o cudziu formu.
                </p>

                {/* 2. Tri roly + fotografia */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto mb-16">
                    <motion.div {...fade} className="relative aspect-[3/2] rounded-3xl overflow-hidden border border-white/10">
                        <Image
                            src="/images/sprava-majetku/nadacie-generacie-v1.webp"
                            alt="Ruky štyroch ľudí rôzneho veku, od dieťaťa po seniora, položené spolu na stole"
                            fill
                            sizes="(min-width: 1024px) 560px, 100vw"
                            className="object-cover"
                        />
                    </motion.div>
                    <motion.div {...fade}>
                        <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Z čoho schéma pozostáva</span>
                        <h2 className="text-2xl lg:text-3xl font-bold font-kanit mb-5">
                            Tri roly, <span className="text-gradient">jasné pravidlá</span>
                        </h2>
                        <ul className="space-y-3">
                            {ROLES.map((r) => (
                                <li key={r.title} className="glass rounded-2xl border border-white/5 p-4 flex gap-4 items-start">
                                    <span className="w-10 h-10 shrink-0 rounded-xl bg-teal/15 text-teal flex items-center justify-center">{r.icon}</span>
                                    <div>
                                        <p className="font-kanit font-semibold text-white leading-tight">{r.title}</p>
                                        <p className="text-white/55 text-sm font-stolzl mt-1">{r.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <p className="text-white/50 text-sm font-stolzl leading-relaxed mt-4">
                            Presné pomenovanie rolí sa líši podľa formy. Pravidlá sa spisujú vopred – aby sa o majetku nerozhodovalo až v spore.
                        </p>
                    </motion.div>
                </div>

                {/* 3. Analógia */}
                <motion.figure {...fade} className="max-w-3xl mx-auto text-center">
                    <Landmark size={28} className="text-teal mx-auto mb-4" />
                    <blockquote className="text-xl lg:text-2xl font-kanit font-semibold text-white leading-snug">
                        <Quote size={18} className="inline text-teal mr-2 -mt-2" aria-hidden="true" />
                        Akoby ste si do súkromného života najali finančného riaditeľa, ktorý má pod kontrolou celý obraz majetku.
                    </blockquote>
                </motion.figure>
            </div>
        </section>
    );
}
