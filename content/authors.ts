import { BASE_URL, ORG } from "@/lib/seo";

/**
 * Autori článkov na blogu.
 *
 * Kľúč objektu je hodnota `author` vo frontmatter článku (content/blog/*.mdx).
 * `id` musí sedieť s Person schémou na domovskej stránke
 * (src/app/(marketing)/page.tsx), aby Google aj AI vyhľadávače chápali,
 * že ide o tú istú osobu.
 */
export type Author = {
    /** @id v schema.org Person – zdieľané s domovskou stránkou. */
    id: string;
    name: string;
    jobTitle: string;
    /** Dve-tri vety pod menom v boxe autora. Bez neho box ukáže len meno a funkciu. */
    bio?: string;
    /** Cesta k fotke v public/. */
    image: string;
    /** Profily na sociálnych sieťach – sameAs v Person schéme. Doplniť, keď budú. */
    sameAs: string[];
    /** Len pre externých autorov – firma, v ktorej pracujú (worksFor v schéme). Bez neho = Mediconect. */
    worksFor?: { name: string; url: string };
};

export const AUTHORS = {
    "tomas-kuchta": {
        id: `${BASE_URL}/#tomas-kuchta`,
        name: "Tomáš Kuchta",
        jobTitle: "Sales & Operation Director, Mediconect",
        bio: `Vedie obchod a prevádzku v agentúre ${ORG.name}. Denne hovorí s lekármi a majiteľmi kliník o tom, ako získať pacientov bez toho, aby marketing zaťažoval ambulanciu. Píše o tom, čo v praxi funguje a čo nie.`,
        image: "/tomas_final.png",
        sameAs: [],
    },
    "viktor-struhar": {
        id: `${BASE_URL}/#viktor-struhar`,
        name: "PhDr. Víťazoslav Struhár",
        jobTitle: "CEO, Mediconect",
        image: "/images/tim/viktor-struhar-v3.webp",
        sameAs: [],
    },
    /**
     * Externý autor – partnerská účtovná kancelária (14. 11. 2026; od 14. 12. 2026 bez zmienky o daniach, BILVAO daňové poradenstvo neposkytuje).
     * Fotka dodaná Viktorom 14. 11. 2026 (výrez hlava a ramená, 400 × 400 px; súbor jakub-buchel-foto.webp).
     */
    "jakub-buchel": {
        id: `${BASE_URL}/#jakub-buchel`,
        name: "Ing. Jakub Buchel",
        jobTitle: "CEO, BILVAO s. r. o.",
        bio: "Vedie BILVAO s. r. o., partnerskú účtovnú kanceláriu Mediconectu. Pre lekárov a ambulancie rieši účtovníctvo, mzdy, personalistiku a ekonomické analýzy.",
        image: "/images/autori/jakub-buchel-foto.webp",
        sameAs: [],
        worksFor: { name: "BILVAO s. r. o.", url: "https://www.bilvao.com" },
    },
} as const satisfies Record<string, Author>;

export type AuthorSlug = keyof typeof AUTHORS;

export function getAuthor(slug: string): Author {
    const author = (AUTHORS as Record<string, Author>)[slug];
    if (!author) {
        throw new Error(`[blog] Neznámy autor "${slug}" – doplňte ho do content/authors.ts`);
    }
    return author;
}
