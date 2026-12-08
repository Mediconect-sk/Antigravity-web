'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Lock, RotateCcw } from 'lucide-react';
import { trackEvent } from '@/lib/track';
import { trail } from '@/lib/seo';
import { OrdinacnyIndexSymbol } from '@/components/OrdinacnyIndexLogo';
import { OBLASTI, ODPOVEDE, PILIERE, type Odpoved } from './oblasti';

/**
 * Rýchla mapa ambulancie (Viktor 8. 12. 2026): bezplatný prvý krok za celú ambulanciu.
 *
 * Odpovede sú len v pamäti prehliadača tejto stránky – nikam sa neposielajú a neukladajú.
 * Meria sa iba to, že lekár mapu začal a dokončil (bez odpovedí, bez osobných údajov).
 * Výsledok je mapa dvanástich oblastí bez skóre, semaforu a poradia (rovnaké pravidlo
 * ako na /ordinacny-index). Otázky sú v HTML vždy, nie až po kliknutí.
 */

export default function Content() {
    const [odpovede, setOdpovede] = useState<Record<string, Odpoved>>({});
    const [zobrazitMapu, setZobrazitMapu] = useState(false);
    const zacata = useRef(false);
    const mapaRef = useRef<HTMLDivElement>(null);

    const pocet = Object.keys(odpovede).length;
    const hotovo = pocet === OBLASTI.length;
    const naOverenie = OBLASTI.filter((o) => odpovede[o.key] && odpovede[o.key] !== 'ano');

    function odpovedz(key: string, value: Odpoved) {
        if (!zacata.current) {
            zacata.current = true;
            trackEvent('mapa_zacata', { stranka: '/rychla-mapa-ambulancie' });
        }
        setOdpovede((prev) => ({ ...prev, [key]: value }));
    }

    function ukazMapu() {
        setZobrazitMapu(true);
        trackEvent('mapa_dokoncena', { na_overenie: OBLASTI.filter((o) => odpovede[o.key] !== 'ano').length });
        setTimeout(() => mapaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }

    function znova() {
        setOdpovede({});
        setZobrazitMapu(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const drobceky = trail('/rychla-mapa-ambulancie');

    return (
        <div className="relative z-10 pt-28 lg:pt-32 pb-16">
            {/* Úvod */}
            <section className="mx-4 lg:mx-8">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#0A2B40] text-[#F2F6F8]">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-60"
                        style={{ backgroundImage: 'linear-gradient(rgba(136,213,219,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(136,213,219,.07) 1px, transparent 1px)', backgroundSize: '56px 56px' }}
                    />
                    <div className="relative max-w-5xl mx-auto px-6 lg:px-12 py-14 lg:py-20">
                        <nav aria-label="Drobčeková navigácia" className="mb-6 font-stolzl text-xs text-[#A9BFCC]">
                            {drobceky.map((c, i) => (
                                <span key={c.path}>
                                    {i > 0 && <span className="mx-2">/</span>}
                                    {i === drobceky.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path} className="hover:underline">{c.name}</Link>}
                                </span>
                            ))}
                        </nav>
                        <p className="font-kanit text-xs font-bold uppercase tracking-[0.2em] text-[#88D5DB] mb-4 flex items-center gap-3">
                            <OrdinacnyIndexSymbol size={28} tone="dark" />
                            Zadarmo · 12 otázok
                        </p>
                        <h1 className="font-kanit font-light text-4xl lg:text-6xl leading-[1.05] text-balance !text-[#F2F6F8]">
                            Rýchla mapa ambulancie: <strong className="font-semibold">kde sa oplatí pozrieť bližšie?</strong>
                        </h1>
                        <p className="mt-6 font-stolzl text-lg text-[#A9BFCC] leading-relaxed max-w-2xl">
                            Jedna otázka na každú z dvanástich oblastí ambulancie ako firmy. Na konci uvidíte mapu s oblasťami, ktoré stojí za to overiť, a s čím súvisia.
                        </p>
                        <p className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#88D5DB]/25 bg-[#041D2C]/60 px-4 py-2.5 font-stolzl text-sm text-[#D6E3EA]">
                            <Lock size={16} className="text-[#88D5DB]" aria-hidden="true" />
                            Odpovede ostávajú vo vašom prehliadači. Nikam ich neposielame.
                        </p>
                    </div>
                </div>
            </section>

            {/* Otázky */}
            <section aria-label="Otázky" className="max-w-5xl mx-auto px-6 lg:px-8 mt-12">
                {PILIERE.map((pilier) => (
                    <div key={pilier} className="mb-10">
                        <h2 className="font-kanit text-xs font-bold uppercase tracking-[0.2em] !text-[#2E8F99] mb-4">{pilier}</h2>
                        <ol className="flex flex-col gap-3">
                            {OBLASTI.filter((o) => o.pilier === pilier).map((o) => {
                                const cislo = OBLASTI.indexOf(o) + 1;
                                const zvolena = odpovede[o.key];
                                return (
                                    <li key={o.key} className={`rounded-2xl border bg-[#fff] p-5 sm:p-6 transition-colors ${zvolena ? 'border-[#4CADB6]/60' : 'border-[#E6E6E6]'}`}>
                                        <fieldset>
                                            <legend className="flex gap-4">
                                                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-kanit font-semibold text-sm ${zvolena ? 'bg-[#4CADB6] text-[#fff]' : 'bg-[#EAF4F5] text-[#2E8F99]'}`}>
                                                    {zvolena ? <Check size={16} aria-hidden="true" /> : cislo}
                                                </span>
                                                <span>
                                                    <span className="block font-stolzl text-xs uppercase tracking-wider text-[#6B7780]">{o.nazov}</span>
                                                    <span className="mt-1 block font-kanit text-lg leading-snug text-[#041D2C]">{o.otazka}</span>
                                                </span>
                                            </legend>
                                            <div className="mt-4 flex flex-wrap gap-2 sm:pl-[52px]">
                                                {ODPOVEDE.map((v) => {
                                                    const aktivna = zvolena === v.value;
                                                    return (
                                                        <label
                                                            key={v.value}
                                                            className={`cursor-pointer rounded-xl border px-4 py-2 font-stolzl text-sm transition-colors ${aktivna ? 'border-[#041D2C] bg-[#041D2C] text-[#fff]' : 'border-[#C9D6DC] bg-[#fff] text-[#041D2C] hover:border-[#4CADB6]'}`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`oblast-${o.key}`}
                                                                value={v.value}
                                                                checked={aktivna}
                                                                onChange={() => odpovedz(o.key, v.value)}
                                                                className="sr-only"
                                                            />
                                                            {v.label}
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        </fieldset>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                ))}

                {/* Pás s postupom a tlačidlom */}
                <div className="sticky bottom-4 z-20 mt-6 flex flex-col sm:flex-row items-center gap-4 rounded-2xl bg-[#041D2C] p-4 sm:p-5 shadow-[0_20px_50px_-20px_rgba(4,29,44,.6)]">
                    <div className="flex-1 w-full">
                        <div className="flex justify-between font-stolzl text-sm text-[#D6E3EA] mb-2">
                            <span>Zodpovedané</span>
                            <span className="font-semibold text-[#fff]">{pocet} z {OBLASTI.length}</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#fff]/10 overflow-hidden">
                            <div className="h-full rounded-full bg-[#88D5DB] transition-all" style={{ width: `${(pocet / OBLASTI.length) * 100}%` }} />
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={ukazMapu}
                        disabled={!hotovo}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#88D5DB] px-6 py-3.5 font-kanit font-semibold text-[#041D2C] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                        Zobraziť moju mapu <ArrowRight size={16} aria-hidden="true" />
                    </button>
                </div>
            </section>

            {/* Mapa */}
            {zobrazitMapu && (
                <section ref={mapaRef} aria-labelledby="mapa-nadpis" className="max-w-6xl mx-auto px-6 lg:px-8 mt-16 scroll-mt-28">
                    <div className="text-center mb-10">
                        <p className="font-kanit text-xs font-bold uppercase tracking-[0.2em] text-[#2E8F99] mb-3">Vaša mapa</p>
                        <h2 id="mapa-nadpis" className="font-kanit font-light text-3xl lg:text-4xl text-balance">
                            {naOverenie.length === 0
                                ? 'Všetkých dvanásť oblastí máte pod kontrolou.'
                                : <>Oblasti, ktoré stojí za to overiť: <strong className="font-semibold">{naOverenie.length} z 12</strong></>}
                        </h2>
                        <p className="mt-3 font-stolzl text-[#3F4B54] max-w-2xl mx-auto">
                            Zvýraznené oblasti nie sú známka ani poradie. Ukazujú, kde chýba istota a s čím daná oblasť súvisí.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {PILIERE.map((pilier) => (
                            <div key={pilier}>
                                <h3 className="font-kanit font-semibold text-sm text-[#041D2C] mb-3 pb-2 border-b-2 border-[#4CADB6]">{pilier}</h3>
                                <ul className="flex flex-col gap-3">
                                    {OBLASTI.filter((o) => o.pilier === pilier).map((o) => {
                                        const overit = odpovede[o.key] !== 'ano';
                                        return (
                                            <li
                                                key={o.key}
                                                className={overit ? 'rounded-2xl bg-[#0A2B40] p-4 text-[#F2F6F8]' : 'rounded-2xl border border-[#E6E6E6] bg-[#fff] p-4 text-[#6B7780]'}
                                            >
                                                <span className="flex items-center justify-between gap-2">
                                                    <span className={`font-kanit font-semibold leading-tight ${overit ? 'text-[#F2F6F8]' : 'text-[#3F4B54]'}`}>{o.nazov}</span>
                                                    {overit
                                                        ? <span className="shrink-0 rounded-full bg-[#88D5DB] px-2 py-0.5 text-[10px] font-stolzl font-semibold uppercase tracking-wider text-[#041D2C]">Overiť</span>
                                                        : <Check size={16} className="shrink-0 text-[#4CADB6]" aria-label="V poriadku" />}
                                                </span>
                                                {overit && (
                                                    <>
                                                        <span className="mt-2 block font-stolzl text-xs leading-snug text-[#A9BFCC]">{o.suvislost}</span>
                                                        <Link href={o.href} className="mt-3 inline-flex items-center gap-1.5 font-stolzl text-xs font-semibold text-[#88D5DB] hover:underline">
                                                            Ako s tým pomáhame <ArrowRight size={13} aria-hidden="true" />
                                                        </Link>
                                                    </>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Ďalší krok */}
                    <div className="mt-12 rounded-3xl bg-[#0A2B40] p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
                        <div>
                            <h2 className="font-kanit font-light text-2xl md:text-3xl text-balance !text-[#F2F6F8]">
                                Mapa ukazuje, kde sa pozrieť. Ordinačný index povie, v akom poradí to riešiť.
                            </h2>
                            <p className="mt-3 font-stolzl text-[#A9BFCC] max-w-xl">
                                Na úvodnom rozhovore prejdeme vašu mapu a povieme, čo z nej vyplýva. Bezplatne a s konkrétnym ďalším krokom.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <Link href="/konzultacia" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#88D5DB] px-6 py-4 font-kanit font-semibold text-[#041D2C] whitespace-nowrap">
                                Dohodnúť úvodný rozhovor <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <Link href="/ordinacny-index" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#88D5DB]/40 px-6 py-4 font-kanit font-semibold text-[#F2F6F8] whitespace-nowrap">
                                Ako funguje Ordinačný index
                            </Link>
                        </div>
                    </div>

                    <div className="mt-6 text-center">
                        <button type="button" onClick={znova} className="inline-flex items-center gap-2 font-stolzl text-sm text-[#3F4B54] hover:underline">
                            <RotateCcw size={14} aria-hidden="true" /> Vyplniť znova
                        </button>
                    </div>
                </section>
            )}
        </div>
    );
}
