import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Dve sekcie domovskej stránky (8. 12. 2026):
 *
 * `TvarMediconectu` – človek, ktorý za Mediconectom stojí, hneď pod úvodom a otázkou
 *   Ordinačného indexu. Citát je prevzatý z článku content/blog/databaza-pacientov-aktivum.mdx
 *   (nevymýšľať nový bez schválenia).
 *
 * `DokazMarketing` – merané čísla jednej kampane (Klient A, anonymizované). Zámerne až pri
 *   pilieri Healthcare marketing a nie v úvode: dôkaz z jednej oblasti v úvode by Mediconect
 *   zaradil medzi marketingové agentúry (rozhodnutie Viktora 8. 12. 2026). Čísla musia ostať
 *   zhodné so stránkou /vysledky a s článkom strategicka-reaktivacia-pacientskej-databazy.
 *
 * Bez framer-motion: obsah je vždy v HTML. Farby sú zapísané priamo, lebo `white`
 * je v tomto webe tmavý atrament (pozri CLAUDE.md).
 */

export function TvarMediconectu() {
    return (
        <section aria-label="Kto stojí za Mediconectom" className="relative z-10 pb-6">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
                <figure className="grid grid-cols-1 sm:grid-cols-[200px_1fr] overflow-hidden rounded-3xl border border-[#E6E6E6] bg-[#fff]">
                    <div className="relative hidden sm:block min-h-[240px]">
                        <Image
                            src="/images/tim/viktor-struhar-v3.webp"
                            alt="PhDr. Víťazoslav Struhár, CEO Mediconect"
                            fill
                            sizes="200px"
                            className="object-cover object-top"
                        />
                    </div>
                    <div className="p-7 sm:p-9 lg:p-10">
                        <p className="font-kanit text-xs font-bold uppercase tracking-[0.2em] text-[#2E8F99] mb-4">Kto je „my“</p>
                        <blockquote className="font-kanit font-light text-xl lg:text-2xl leading-snug text-[#041D2C] text-balance">
                            „Máte kmeň 2&nbsp;000 pacientov? Potom ste vlastníkom firmy s 2&nbsp;000 zákazníkmi a staráte sa nielen o ich zdravie, ale aj o ich spokojnosť a vernosť.“
                        </blockquote>
                        <figcaption className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <span className="flex items-center gap-3">
                                <span className="relative block sm:hidden h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#4CADB6]">
                                    <Image src="/images/tim/viktor-struhar-v3.webp" alt="" fill sizes="56px" className="object-cover object-top" />
                                </span>
                                <span>
                                    <span className="block font-kanit font-semibold text-[#041D2C]">PhDr. Víťazoslav Struhár</span>
                                    <span className="block font-stolzl text-sm text-[#3F4B54]">CEO, Mediconect</span>
                                </span>
                            </span>
                            <Link href="/o-nas" className="inline-flex items-center gap-2 font-kanit font-semibold text-sm text-[#041D2C] underline underline-offset-4 decoration-[#4CADB6] decoration-2 hover:no-underline">
                                Kto sme a ako pracujeme <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </figcaption>
                    </div>
                </figure>
            </div>
        </section>
    );
}

const CISLA = [
    { hodnota: '1 618', popis: 'oslovených pacientov' },
    { hodnota: '71 %', popis: 'otvorených e-mailov' },
    { hodnota: '1', popis: 'edukatívny e-mail' },
];

const STLPCE = [
    { popis: 'Pred kampaňou', hodnota: 100, farba: '#C9D6DC' },
    { popis: 'Po kampani', hodnota: 142, farba: '#4CADB6' },
];

export function DokazMarketing() {
    return (
        <section aria-labelledby="dokaz-marketing-nadpis" className="relative z-10 pt-4 pb-2">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#E6E6E6] bg-[#fff] p-7 sm:p-10 lg:p-12">
                    <div className="lg:col-span-6">
                        <p className="font-kanit text-xs font-bold uppercase tracking-[0.2em] text-[#2E8F99] mb-4">Healthcare marketing · výsledok z praxe</p>
                        <h2 id="dokaz-marketing-nadpis" className="font-kanit font-light text-3xl lg:text-4xl leading-tight text-balance !text-[#041D2C]">
                            Jedna e-mailová kampaň. <strong className="font-semibold">O&nbsp;42&nbsp;% viac rezervácií na prevenciu.</strong>
                        </h2>
                        <p className="mt-4 font-stolzl text-[#3F4B54] leading-relaxed max-w-xl">
                            Všeobecný lekár, vlastná databáza pacientov. Nie reklama, ale jeden edukatívny e-mail o prevencii, bez priameho pozývania na prehliadku.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                            <Link href="/vysledky" className="inline-flex items-center gap-2 font-kanit font-semibold text-[#041D2C] underline underline-offset-4 decoration-[#4CADB6] decoration-2 hover:no-underline">
                                Pozrieť celý postup <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <span className="font-stolzl text-xs text-[#6B7780]">Klient A, anonymizované. Výsledok jednej kampane, nie prísľub pre každú ambulanciu.</span>
                        </div>
                    </div>

                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-8 items-end">
                        {/* Graf pred / po – index, obdobie pred kampaňou = 100 */}
                        <figure className="w-full sm:w-56">
                            <div className="flex items-end justify-center gap-6 h-40 border-b border-[#C9D6DC]">
                                {STLPCE.map((s) => (
                                    <div key={s.popis} className="flex h-full w-20 flex-col items-center justify-end" title={`${s.popis}: ${s.hodnota}`}>
                                        <span className="mb-1.5 font-kanit font-semibold text-sm text-[#041D2C]">{s.hodnota}</span>
                                        <div className="w-full rounded-t-md" style={{ height: `${(s.hodnota / 150) * 100}%`, backgroundColor: s.farba }} />
                                    </div>
                                ))}
                            </div>
                            <div className="mt-2 flex justify-center gap-6 font-stolzl text-xs text-[#3F4B54]">
                                {STLPCE.map((s) => (
                                    <span key={s.popis} className="w-20 text-center">{s.popis}</span>
                                ))}
                            </div>
                            <figcaption className="mt-2 text-center font-stolzl text-[11px] text-[#6B7780]">
                                Rezervácie preventívnych prehliadok, index (pred kampaňou = 100)
                            </figcaption>
                        </figure>

                        <ul className="grid grid-cols-1 gap-3 sm:gap-4">
                            {CISLA.map((c) => (
                                <li key={c.popis} className="flex items-baseline gap-3 rounded-2xl bg-[#EAF4F5] px-4 py-3 sm:block">
                                    <span className="block min-w-[4.5rem] font-kanit font-semibold text-2xl leading-none text-[#041D2C] sm:min-w-0">{c.hodnota}</span>
                                    <span className="block font-stolzl text-xs text-[#3F4B54] leading-snug sm:mt-1">{c.popis}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
