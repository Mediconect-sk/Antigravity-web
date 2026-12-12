import type { FaqItem } from "@/lib/seo";

/**
 * Časté otázky ku kontrole vykazovania a úhrad. Server (page.tsx → FAQPage JSON-LD)
 * aj klient (UhradyExtra.tsx) čítajú ten istý zoznam, aby sa nerozišli.
 * Bez čísel, percent a sľubov výsledku.
 */
export const UHRADY_FAQ: FaqItem[] = [
    {
        question: "Koľko kontrola vykazovania a úhrad stojí?",
        answer:
            "Cenu a spôsob spolupráce dohodneme na úvodnom rozhovore, ešte pred začiatkom práce. Závisí od rozsahu kontroly a od toho, s koľkými poisťovňami ambulancia pracuje. Úvodný rozhovor je bezplatný a k ničomu vás nezaväzuje.",
    },
    {
        question: "Potrebujete na kontrolu mená pacientov?",
        answer:
            "Nie. Kontrolu robíme na anonymizovanej vzorke alebo priamo vo vašej ambulancii. Ak by sme s údajmi pacientov pracovať museli, stane sa tak len na základe zmluvy o spracúvaní osobných údajov. Údaje o zdraví patria medzi osobitné kategórie, preto s nimi zaobchádzame najprísnejšie.",
    },
    {
        question: "Garantujete, že sa úhrady zvýšia?",
        answer:
            "Nie. Výsledok závisí od toho, ako sa vo vašej ambulancii vykazuje dnes. Sľúbiť môžeme dôkladnú kontrolu, jasný zoznam zistených chýb a návrh opráv, nie konkrétnu sumu.",
    },
    {
        question: "Nejde o navyšovanie výkonov?",
        answer:
            "Nie. Vykazujeme len výkony, ktoré boli skutočne poskytnuté a sú zdokumentované. Cieľom je, aby poisťovňa uznala to, čo ste naozaj odviedli, nie aby ste vykazovali viac.",
    },
    {
        question: "Čo ak poisťovňa výkon neuzná ani po oprave?",
        answer:
            "Vtedy ide o spor s poisťovňou a jeho právne posúdenie patrí advokátovi. My pripravíme podklady z vykazovania a spolu s vami sa dohodneme na ďalšom postupe.",
    },
    {
        question: "Kto kontrolu robí?",
        answer:
            "Kontrolu vedie váš osobný partner z Mediconectu. Konkrétneho človeka vám predstavíme na úvodnom rozhovore, pred podpisom akejkoľvek zmluvy.",
    },
];
