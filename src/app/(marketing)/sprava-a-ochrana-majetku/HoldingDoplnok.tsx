'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { User, Building2, Stethoscope, Home, TrendingUp, ArrowDown, ArrowRight, Check } from 'lucide-react';

/**
 * Holdingová štruktúra – doplnok k HoldingSection (Sections.tsx):
 * 1) modelová schéma štruktúry, 2) tok peňazí od zisku po predaj podielu,
 * 3) prečo to riešiť včas (vek lekárov) s fotografiou.
 *
 * Právne tvrdenia sú zámerne obmedzené na to, čo sa dá overiť v zákone o dani z príjmov
 * (§ 12 ods. 7 písm. c), § 13c) a vždy sa pri nich uvádza posúdenie daňovým partnerom.
 * Žiadne výnosy ani sľuby úspory.
 */

const fade = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5 },
};

const OPERATING = [
    { icon: <Stethoscope size={22} />, title: 'Ambulancia', text: 'Prevádzka a riziko zostávajú tu.' },
    { icon: <Home size={22} />, title: 'Priestory', text: 'Nehnuteľnosť, ktorú prenajíma prevádzke.' },
    { icon: <TrendingUp size={22} />, title: 'Investície', text: 'Rezerva a rast mimo prevádzky.' },
];

const FLOW = [
    { title: 'Ambulancia zarobí', text: 'Zisk vzniká v prevádzke.' },
    { title: 'Dividenda do holdingu', text: 'Podiel na zisku obchodnej spoločnosti nie je u právnickej osoby predmetom dane (§ 12 ods. 7 písm. c) zákona o dani z príjmov).' },
    { title: 'Holding reinvestuje', text: 'Priestory, rezerva, investície – podľa vášho plánu.' },
    { title: 'Predaj alebo odovzdanie', text: 'Príjem z predaja podielu môže byť pri splnení podmienok oslobodený (§ 13c).' },
];

export function HoldingDoplnok() {
    return (
        <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* 1. Schéma štruktúry */}
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Ako to vyzerá</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">
                        Jedna spoločnosť vlastní, <span className="text-gradient">ostatné pracujú</span>
                    </h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Modelová schéma. Skutočnú štruktúru navrhneme podľa vášho zisku, rizík a rodiny.
                    </p>
                </div>

                <motion.div {...fade} className="max-w-4xl mx-auto mb-16" role="img" aria-label="Schéma: majiteľ vlastní holding, holding vlastní ambulanciu, priestory a investície">
                    <div className="flex flex-col items-center">
                        <div className="glass rounded-2xl border border-white/10 px-6 py-4 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-teal/15 text-teal flex items-center justify-center"><User size={22} /></span>
                            <div>
                                <p className="font-kanit font-semibold text-white leading-tight">Majiteľ</p>
                                <p className="text-white/50 text-xs font-stolzl">Lekár a jeho rodina</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center py-1">
                            <span className="w-px h-5 bg-teal/50" />
                            <ArrowDown size={18} className="text-teal" />
                        </div>

                        <div className="rounded-2xl border border-teal/50 bg-teal/[0.08] px-8 py-5 text-center w-full max-w-md">
                            <span className="flex items-center justify-center gap-2 text-teal text-xs font-bold uppercase tracking-widest font-kanit">
                                <Building2 size={16} /> Ochrana
                            </span>
                            <p className="font-kanit font-semibold text-white text-xl mt-1">Holding</p>
                            <p className="text-white/60 text-sm font-stolzl mt-1">Vlastní podiely a stráži zarobené.</p>
                        </div>

                        <div className="flex flex-col items-center py-1">
                            <span className="w-px h-5 bg-teal/50" />
                            <ArrowDown size={18} className="text-teal" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {OPERATING.map((o) => (
                            <div key={o.title} className="glass rounded-2xl border border-white/10 p-5 text-center">
                                <span className="w-11 h-11 rounded-xl bg-white/5 text-teal flex items-center justify-center mx-auto mb-3">{o.icon}</span>
                                <p className="font-kanit font-semibold text-white">{o.title}</p>
                                <p className="text-white/55 text-sm font-stolzl mt-1 leading-relaxed">{o.text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-white/40 text-xs font-stolzl mt-4">
                        Prípadný spor či nárok z prevádzky smeruje na ambulanciu. Rozsah ochrany vždy posúdi advokát.
                    </p>
                </motion.div>

                {/* 2. Tok peňazí */}
                <div className="text-center mb-10">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Cesta zisku</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">
                        Od zisku v ambulancii <span className="text-gradient">po predaj podielu</span>
                    </h2>
                </div>

                <ol className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-2 mb-6 items-stretch">
                    {FLOW.map((f, i) => (
                        <motion.li key={f.title} {...fade} className="relative flex lg:items-stretch">
                            <div className="glass rounded-2xl border border-white/5 p-6 flex-1">
                                <span className="font-kanit font-bold text-teal text-sm">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="font-kanit font-semibold text-white text-lg mt-1 mb-2">{f.title}</h3>
                                <p className="text-white/55 text-sm font-stolzl leading-relaxed">{f.text}</p>
                            </div>
                            {i < FLOW.length - 1 && (
                                <span className="hidden lg:flex items-center justify-center w-6 shrink-0 text-teal" aria-hidden="true">
                                    <ArrowRight size={18} />
                                </span>
                            )}
                        </motion.li>
                    ))}
                </ol>

                <motion.div {...fade} className="flex flex-wrap justify-center gap-3 mb-16">
                    <span className="rounded-full border border-teal/40 bg-teal/[0.06] px-4 py-2 text-sm text-white/75 font-stolzl">
                        Podmienka § 13c: podiel držaný 24 po sebe nasledujúcich mesiacov
                    </span>
                    <span className="rounded-full border border-teal/40 bg-teal/[0.06] px-4 py-2 text-sm text-white/75 font-stolzl">
                        Podmienka § 13c: priamy podiel najmenej 10 %
                    </span>
                </motion.div>

                {/* 3. Prečo včas + fotografia */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
                    <motion.div {...fade} className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/10">
                        <Image
                            src="/images/sprava-majetku/holding-podpis-zmluvy-v1.webp"
                            alt="Dvaja podnikatelia podpisujú zmluvu, kým im právnička vysvetľuje podmienky"
                            fill
                            sizes="(min-width: 1024px) 560px, 100vw"
                            className="object-cover"
                        />
                    </motion.div>
                    <motion.div {...fade}>
                        <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Prečo to riešiť včas</span>
                        <h2 className="text-2xl lg:text-3xl font-bold font-kanit mb-5">
                            Odovzdanie praxe sa pripravuje <span className="text-gradient">roky vopred</span>
                        </h2>
                        <div className="grid grid-cols-2 gap-4 mb-5">
                            <div className="glass rounded-2xl border border-white/10 p-5">
                                <p className="font-kanit font-bold text-teal text-4xl leading-none">57</p>
                                <p className="text-white/60 text-sm font-stolzl mt-2">rokov je priemerný vek všeobecných lekárov</p>
                            </div>
                            <div className="glass rounded-2xl border border-white/10 p-5">
                                <p className="font-kanit font-bold text-teal text-4xl leading-none">40 %</p>
                                <p className="text-white/60 text-sm font-stolzl mt-2">z nich je staršie ako 62 rokov</p>
                            </div>
                        </div>
                        <ul className="space-y-3 mb-4">
                            {[
                                'Podmienka 24 mesiacov sa nedá „dobehnúť“ pred predajom – štruktúra musí stáť skôr.',
                                'Pripravená štruktúra zjednoduší odovzdanie praxe rodine alebo kolegovi.',
                                'Návrh robíme s advokátom a partnerskou daňovou kanceláriou.',
                            ].map((t) => (
                                <li key={t} className="flex gap-3 items-start text-white/70 font-stolzl text-sm leading-relaxed">
                                    <Check size={16} className="text-teal shrink-0 mt-0.5" />
                                    <span>{t}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-white/40 text-xs font-stolzl">
                            Zdroj údajov o veku: Ministerstvo zdravotníctva SR, 2024 (cez TASR). Daňové pravidlá sa menia – vždy platí aktuálne znenie zákona a posúdenie daňovým partnerom.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
