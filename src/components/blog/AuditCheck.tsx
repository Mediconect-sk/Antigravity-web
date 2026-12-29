"use client";

import { useState } from "react";

/**
 * Interaktívny samo-audit v článku: čitateľ pri každej otázke zvolí „Viem“ alebo
 * „Neviem“ a pod zoznamom dostane vyhodnotenie. Otázky aj všetky texty sú v DOM
 * vždy (SEO), stav sa drží len v prehliadači – nič sa neodosiela.
 */
export function AuditCheck({
    questions,
    threshold = 3,
    ok,
    warn,
    warnCta,
}: {
    questions: string[];
    /** Od koľkých „Neviem“ sa zobrazí varovné vyhodnotenie. */
    threshold?: number;
    ok: string;
    warn: string;
    /**
     * Tlačidlo pod varovným vyhodnotením (napr. na bezplatnú konzultáciu).
     * Lekár, ktorý odpovie „Neviem“, je najteplejší záujemca – ide rovno
     * na formulár, nie k vlastnému účtovníkovi (Viktor 29. 12. 2026).
     */
    warnCta?: { text: string; href: string };
}) {
    const [answers, setAnswers] = useState<Record<number, "viem" | "neviem">>({});
    const answered = Object.keys(answers).length;
    const unknown = Object.values(answers).filter((a) => a === "neviem").length;
    const done = answered === questions.length;

    return (
        <div className="not-prose glass rounded-2xl border border-teal/15 p-6 my-8">
            <ol className="space-y-4">
                {questions.map((q, i) => {
                    const a = answers[i];
                    return (
                        <li key={q} className="flex flex-col sm:flex-row sm:items-center gap-3">
                            <span className="flex-1 text-white/80 leading-relaxed">
                                <span className="text-teal font-semibold mr-2">{i + 1}.</span>
                                {q}
                            </span>
                            <span className="flex gap-2 shrink-0" role="group" aria-label={`Odpoveď na otázku ${i + 1}`}>
                                {(["viem", "neviem"] as const).map((v) => (
                                    <button
                                        key={v}
                                        type="button"
                                        aria-pressed={a === v}
                                        onClick={() => setAnswers((s) => ({ ...s, [i]: v }))}
                                        className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                                            a === v
                                                ? "bg-teal text-[#ffffff] border-teal"
                                                : "bg-transparent text-teal border-teal/40 hover:border-teal"
                                        }`}
                                    >
                                        {v === "viem" ? "Viem" : "Neviem"}
                                    </button>
                                ))}
                            </span>
                        </li>
                    );
                })}
            </ol>
            <div className="mt-6 pt-5 border-t border-teal/15 text-white/80 leading-relaxed" aria-live="polite">
                {done ? (
                    <p>
                        <strong className="text-white">
                            {unknown} z {questions.length} odpovedí „Neviem“.
                        </strong>{" "}
                        {unknown >= threshold ? warn : ok}
                    </p>
                ) : null}
                {done && unknown >= threshold && warnCta ? (
                    // Obyčajný odkaz (nie next/link): celé načítanie stránky, aby zdroj
                    // návštevy zachytil UTM značky a dopyt bol v CRM pri tomto článku.
                    <a
                        href={warnCta.href}
                        className="mt-4 inline-block rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-[#ffffff] no-underline hover:opacity-90"
                        style={{ color: "#ffffff", textDecoration: "none" }}
                    >
                        {warnCta.text}&nbsp;→
                    </a>
                ) : null}
                {done ? null : (
                    <p className="text-white/50">
                        Odpovedzte na všetkých {questions.length} otázok a dostanete vyhodnotenie.
                    </p>
                )}
            </div>
        </div>
    );
}
