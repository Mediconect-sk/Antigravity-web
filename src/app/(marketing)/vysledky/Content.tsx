'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { trail } from '@/lib/seo';
import CTABanner from '@/components/CTABanner';
import CaseStudyDashboard from '@/components/CaseStudyDashboard';
import { TrendingUp, Award, Users, BarChart3, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

/* Odborní partneri (Viktor 15. 12. 2026). Pri každom len to, čo robí podľa zmluvy:
   BILVAO iba účtovníctvo, mzdy, personalistika a ekonomické analýzy – nikdy dane (zmluva, bod 8.3).
   MyLife je prepojená spoločnosť; regulačné údaje zhodné s FINANCE_DISCLOSURE.
   Advokát pribudne po súhlase s uvedením menom. Referencie klientov len so súhlasom. */
const partneri = [
    {
        nazov: 'BILVAO s. r. o.',
        ikona: '/images/partneri/bilvao.svg',
        web: 'https://bilvao.com/',
        uloha: 'Vedenie účtovníctva, mzdy, personalistika a ekonomické analýzy pre ambulancie.',
        pozn: 'Službu poskytuje priamo BILVAO. Daňové poradenstvo neposkytuje.',
    },
    {
        nazov: 'MyLife Slovensko, a.s.',
        ikona: '/images/partneri/mylife.svg',
        web: 'https://www.mylife.sk/',
        uloha: 'Finančné plánovanie a správa majetku lekára (reg. č. NBS 279452).',
        pozn: 'Prepojená spoločnosť. Mediconect je podriadený finančný agent (reg. č. NBS 287404) pod garantom UNIVERSAL maklérsky dom a.s. (reg. č. NBS 3389).',
    },
];

/* Odborná prítomnosť – len podujatia, kde Mediconect skutočne vystúpil (články na blogu).
   Logá SSVPL, WONCA/EUROPREV a EURIPA sa nepoužívajú bez súhlasu organizátorov. */
const podujatia = [
    {
        nazov: '47. výročná konferencia SSVPL',
        kde: 'Vysoké Tatry · október 2026',
        co: 'Workshop „Ekonomická imunita ambulancie“ pre všeobecných lekárov: slabé miesta, ktoré ohrozujú hodnotu praxe.',
        href: '/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie',
        img: '/images/blog/ssvpl-2026/workshop-ekonomicka-imunita.webp',
        alt: 'Workshop Ekonomická imunita ambulancie na konferencii SSVPL',
    },
    {
        nazov: 'EURIPA Rural Health Forum 2026',
        kde: 'Cartagena · október 2026',
        co: 'S MUDr. Čajkom a MUDr. Molčanom: ako personalizovaná komunikácia pomáha prevencii vo vidieckej praxi.',
        href: '/blog/euripa-rural-health-forum-2026-cartagena',
        img: '/images/blog/euripa-2026/molcan-euripa-forum.webp',
        alt: 'MUDr. Ľubomír Molčan na EURIPA Rural Health Forum v Cartagene',
    },
    {
        nazov: 'EUROPREV Forum 2026',
        kde: 'Madrid · jún 2026',
        co: 'Za SSVPL koncept preventívneho ekosystému ambulancie, v ktorom komunikácia slúži edukácii pacientov.',
        href: '/blog/europrev-forum-2026-madrid',
        img: '/images/blog/europrev-2026/fakulta-mediciny-uam-v2.webp',
        alt: 'Fakulta medicíny v Madride, miesto EUROPREV Fora 2026',
    },
];

const stats = [
    // Čísla sú z prípadovej štúdie nižšie (CaseStudyDashboard) – nie súhrnné
    // odhady. Nové číslo sem patrí len s meraním, ktoré ho dokladá.
    { label: "Viac rezervácií na preventívne prehliadky", value: "+42 %", icon: <TrendingUp className="text-teal" /> },
    { label: "Oslovených pacientov", value: "1 618", icon: <Users className="text-teal" /> },
    { label: "Doručených e-mailov", value: "99 %", icon: <Award className="text-teal" /> },
    { label: "Otvorených e-mailov", value: "71 %", icon: <BarChart3 className="text-teal" /> }
];

export default function ResultsPage() {
    return (
        <div className="min-h-screen">
            <PageHero
                breadcrumbs={trail("/vysledky")}
                title="Výsledky a partneri" 
                subtitle="Nerobíme marketing pre dojmy. Vyhodnocujeme ho podľa reálnych čísel a výsledky ukazujeme transparentne."
                badge="Dáta a fakty"
            />

            <section className="py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <p className="text-center text-white/40 text-sm font-stolzl mb-6">
                        Merané výsledky jednej e-mailovej kampane pre ambulanciu (Klient A, anonymizované) – detail v&nbsp;prípadovej štúdii nižšie.
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass p-8 rounded-2xl border border-white/5 text-center group hover:glow-teal transition-all"
                            >
                                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {stat.icon}
                                </div>
                                <div className="text-3xl lg:text-4xl font-bold text-white mb-2 font-kanit">{stat.value}</div>
                                <div className="text-white/40 text-sm font-stolzl">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mb-24">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-5xl font-bold font-kanit mb-6">Detailné <span className="text-gradient">prípadové štúdie</span></h2>
                            <p className="text-white/50 max-w-2xl mx-auto font-stolzl">Jedna kampaň, jeden všeobecný lekár, +42 % rezervácií na prevenciu. Tu je celý postup.</p>
                        </div>
                        <CaseStudyDashboard />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24 border-t border-white/5">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-8 leading-tight">
                                Ako meriame <span className="text-gradient">úspech?</span>
                            </h2>
                            <div className="space-y-8">
                                {[
                                    { title: "Kvalita, nie kvantita", desc: "Nemeráme len počet kliknutí, ale počet reálnych objednávok a kvalitu nových pacientov." },
                                    { title: "LTV (Lifetime Value)", desc: "Sledujeme, ako sa pacient vracia a akú celkovú hodnotu prináša vašej ambulancii." },
                                    { title: "Cena za akvizíciu (CPA)", desc: "Sledujeme náklady na získanie pacienta a priebežne ich optimalizujeme." },
                                    { title: "Pomer prevencie", desc: "Sledujeme nárast preventívnych prehliadok, ktoré sú kľúčové pre zdravie aj ekonomiku praxe." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <div>
                                            <div className="font-bold text-white mb-1 font-kanit">{item.title}</div>
                                            <div className="text-white/40 text-sm font-stolzl leading-relaxed">{item.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-teal/5 blur-[120px] rounded-full" />
                            <div className="glass rounded-3xl p-10 border border-white/10 relative z-10">
                                <h3 className="text-2xl font-bold mb-6 font-kanit">Mesačný reporting</h3>
                                <p className="text-white/60 font-stolzl leading-relaxed mb-8">
                                    Každý náš klient dostáva prehľadný report, ktorý hovorí rečou biznisu. Žiadny marketingový žargón, ale jasné odpovede na otázky: Koľko nás to stálo? Čo sme získali? Čo budeme robiť ďalej?
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Odborní partneri */}
            <section className="pb-24 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="mb-12 max-w-2xl">
                        <p className="text-teal uppercase tracking-widest text-xs font-bold font-kanit mb-4">Partneri</p>
                        <h2 className="text-3xl lg:text-5xl font-bold font-kanit mb-4">Kto robí <span className="text-gradient">odborné veci</span></h2>
                        <p className="text-white/50 font-stolzl">Regulované a odborné služby poskytujú partneri s príslušným oprávnením. Mediconect ich koordinuje, aby zapadli do vášho plánu.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {partneri.map((p) => (
                            <article key={p.nazov} className="glass rounded-3xl p-8 flex flex-col gap-3">
                                <div className="flex items-center gap-4">
                                    {/* Ikona z webu partnera (Viktor 15. 12. 2026) */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={p.ikona} alt="" width={48} height={48} className="w-12 h-12 rounded-xl object-contain shrink-0" />
                                    <h3 className="text-2xl font-kanit font-semibold">{p.nazov}</h3>
                                </div>
                                <p className="text-white/70 font-stolzl leading-relaxed">{p.uloha}</p>
                                <p className="text-white/40 font-stolzl text-sm leading-relaxed">{p.pozn}</p>
                                <a href={p.web} target="_blank" rel="noopener" className="mt-auto text-teal font-semibold font-stolzl text-sm hover:underline">{p.web.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Odborná prítomnosť (Viktor 15. 12. 2026) */}
            <section className="pb-24 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="mb-12 max-w-2xl">
                        <p className="text-teal uppercase tracking-widest text-xs font-bold font-kanit mb-4">Odborná prítomnosť</p>
                        <h2 className="text-3xl lg:text-5xl font-bold font-kanit mb-4">Medzi lekármi, <span className="text-gradient">nie len na webe</span></h2>
                        <p className="text-white/50 font-stolzl">O ekonomike a prevencii v ambulancii hovoríme na odborných podujatiach doma aj v zahraničí.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {podujatia.map((d) => (
                            <Link key={d.nazov} href={d.href} className="group glass rounded-3xl overflow-hidden flex flex-col">
                                <div className="relative aspect-[3/2]">
                                    <Image src={d.img} alt={d.alt} fill sizes="(min-width: 768px) 380px, 90vw" className="object-cover" />
                                </div>
                                <div className="p-6 flex flex-col gap-2 flex-1">
                                    <p className="text-teal text-xs font-bold uppercase tracking-widest font-kanit">{d.kde}</p>
                                    <h3 className="text-xl font-kanit font-semibold">{d.nazov}</h3>
                                    <p className="text-white/70 font-stolzl leading-relaxed text-sm">{d.co}</p>
                                    <span className="mt-auto pt-2 inline-flex items-center gap-2 text-teal font-semibold font-stolzl text-sm">Čítať článok →</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Štandard diskrétnosti */}
            <section className="pb-8 relative z-10">
                <div className="max-w-4xl mx-auto px-6 lg:px-8">
                    <div className="glass rounded-3xl p-8 lg:p-10">
                        <h3 className="text-2xl font-kanit font-semibold mb-3">Prečo nezverejňujeme všetkých klientov</h3>
                        <p className="text-white/70 font-stolzl leading-relaxed">
                            V medicíne aj pri majetku je diskrétnosť základom spolupráce. Pred zdieľaním údajov podpisujeme zmluvu o&nbsp;mlčanlivosti. Meno lekára, názov ambulancie ani samotnú spoluprácu nezverejňujeme bez písomného súhlasu a&nbsp;finančné údaje klientov v&nbsp;prípadových štúdiách nepoužívame.
                        </p>
                    </div>
                </div>
            </section>

            <CTABanner 
                title="Chcete podobný prístup aj vo vašej praxi?"
                description="Začnime rozhovorom o vašej situácii, bez záväzkov a bez tlačenia do riešení, ktoré nepotrebujete."
            />
            <div className="relative z-10 -mt-12 pb-24 text-center">
                <Link href="/ordinacny-index" className="font-stolzl text-teal font-semibold underline underline-offset-4 hover:no-underline">
                    Alebo si pozrite, čo mapuje Ordinačný index
                </Link>
            </div>
        </div>
    );
}
