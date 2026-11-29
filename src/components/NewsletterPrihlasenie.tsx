'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { trackEvent } from '@/lib/track';
import { utmPreCrm } from '@/lib/zdroj';

/**
 * Prihlásenie na e-mailový newsletter Efektívna ambulancia (Ordevia #5231).
 *
 * Zapisuje cez /api/newsletter do CRM Ordevia. Potvrdzovací e-mail (double
 * opt-in) posiela CRM – web adresu sám neoznačuje za potvrdenú, preto text
 * po odoslaní žiada potvrdenie v schránke.
 */
export default function NewsletterPrihlasenie() {
    const [meno, setMeno] = useState('');
    const [email, setEmail] = useState('');
    const [suhlas, setSuhlas] = useState(false);
    const [odoslane, setOdoslane] = useState(false);
    const [nacitavam, setNacitavam] = useState(false);
    const [chyba, setChyba] = useState('');

    const odoslat = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim() || !suhlas) return;
        setNacitavam(true);
        setChyba('');
        try {
            const res = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim(), meno: meno.trim() || undefined, utm: utmPreCrm() }),
            });
            if (res.ok) {
                trackEvent('newsletter_prihlaseny', { stranka: window.location.pathname });
                setOdoslane(true);
            } else {
                const data = await res.json().catch(() => ({}));
                setChyba(data.error || 'Prihlásenie sa nepodarilo. Skúste to prosím znova.');
            }
        } catch {
            setChyba('Chyba pripojenia. Skontrolujte prosím internetové pripojenie.');
        } finally {
            setNacitavam(false);
        }
    };

    if (odoslane) {
        return (
            <div className="glass-strong rounded-3xl p-8 text-center" role="status">
                <div className="w-12 h-12 bg-teal/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={24} className="text-teal" />
                </div>
                <h2 className="text-white font-bold font-kanit text-xl mb-2">Ešte jeden krok</h2>
                <p className="text-white/70 font-stolzl">
                    Na adresu <strong className="text-white">{email.trim()}</strong> sme poslali e-mail.
                    Odber potvrdíte kliknutím na tlačidlo v ňom. Ak e-mail nevidíte, pozrite aj priečinok Reklamy alebo Spam.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={odoslat} className="glass-strong rounded-3xl p-6 lg:p-8 flex flex-col gap-4">
            <label className="flex flex-col gap-2">
                <span className="text-white/70 text-sm font-stolzl">Meno a priezvisko (nepovinné)</span>
                <input
                    type="text"
                    autoComplete="name"
                    value={meno}
                    onChange={(e) => setMeno(e.target.value)}
                    maxLength={200}
                    disabled={nacitavam}
                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 rounded-2xl py-4 px-5 focus:outline-none focus:border-teal/50 focus:ring-1 focus:ring-teal/50 font-stolzl disabled:opacity-50"
                />
            </label>
            <label className="flex flex-col gap-2">
                <span className="text-white/70 text-sm font-stolzl">E-mail</span>
                <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    maxLength={254}
                    disabled={nacitavam}
                    placeholder="vas@email.sk"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 rounded-2xl py-4 px-5 focus:outline-none focus:border-teal/50 focus:ring-1 focus:ring-teal/50 font-stolzl disabled:opacity-50"
                />
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
                <input
                    type="checkbox"
                    required
                    checked={suhlas}
                    onChange={(e) => setSuhlas(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-teal"
                />
                <span className="text-white/60 text-xs leading-relaxed">
                    Súhlasím so spracovaním osobných údajov na účely zasielania noviniek v súlade s dokumentom{' '}
                    <a href="/ochrana-osobnych-udajov" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
                        Ochrana osobných údajov
                    </a>.
                </span>
            </label>
            <button
                type="submit"
                disabled={nacitavam || !suhlas}
                className="h-14 bg-teal text-navy-dark font-bold font-kanit text-base rounded-full hover:bg-teal/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {nacitavam ? 'Odosielam…' : 'Odoberať newsletter'}
            </button>
            {chyba && <p className="text-red-400 text-sm font-stolzl" role="alert">{chyba}</p>}
        </form>
    );
}
