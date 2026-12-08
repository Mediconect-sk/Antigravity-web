/**
 * Rýchla mapa ambulancie – dvanásť otázok, jedna na každú oblasť Ordinačného indexu.
 * Otázky schválil Viktor 8. 12. 2026. Kľúče a odkazy oblastí sú rovnaké ako v mape
 * na /ordinacny-index (RelationMap.tsx) – pri zmene oblasti treba upraviť oboje.
 *
 * Bez skóre a bez poradia: mapa len ukáže, kde sa oplatí pozrieť bližšie.
 * Priority a poradie krokov patria do plateného Implementačného plánu.
 */

export type Pilier = 'Business partner' | 'Healthcare marketing' | 'Prevádzka a manažment' | 'Majetok a štruktúra';

export type Oblast = {
    key: string;
    pilier: Pilier;
    nazov: string;
    otazka: string;
    /** Jedna veta: s čím oblasť súvisí. Zobrazí sa pri oblasti, ktorú treba overiť. */
    suvislost: string;
    href: string;
};

export const PILIERE: Pilier[] = ['Business partner', 'Healthcare marketing', 'Prevádzka a manažment', 'Majetok a štruktúra'];

export const OBLASTI: Oblast[] = [
    {
        key: 'A', pilier: 'Business partner', nazov: 'Vízia a ciele',
        otazka: 'Máte napísané, kde má byť ambulancia o päť rokov: veľkosť, príjem a vaša úloha v nej?',
        suvislost: 'Bez cieľa sa ťažko rozhoduje o kapacite, personáli aj o tom, koľko si z firmy vyberať.',
        href: '/business-partner/start-vlastnej-ambulancie',
    },
    {
        key: 'B', pilier: 'Business partner', nazov: 'Firma a vlastníctvo',
        otazka: 'Viete, prečo má vaša firma práve túto právnu formu a čo by sa stalo s vaším podielom pri dlhšom výpadku?',
        suvislost: 'Forma firmy ovplyvňuje dane pri výbere zisku, ručenie aj to, čo sa stane pri výpadku alebo predaji.',
        href: '/sprava-a-ochrana-majetku/holdingova-struktura',
    },
    {
        key: 'C', pilier: 'Business partner', nazov: 'Ambulancie a kapacita',
        otazka: 'Viete, koľko hodín týždenne je ambulancia naozaj vyťažená a koľko pacientov ešte unesie?',
        suvislost: 'Voľná kapacita rozhoduje, či sa marketing a doplnkové služby vôbec oplatia.',
        href: '/business-partner/efektivna-a-ziskova-ambulancia',
    },
    {
        key: 'G', pilier: 'Healthcare marketing', nazov: 'Značka, web a marketing',
        otazka: 'Viete, odkiaľ k vám prichádzajú noví pacienti a koľko ich bolo za posledný mesiac?',
        suvislost: 'Bez prehľadu o zdrojoch pacientov sa nedá zmerať, či sa marketing vracia.',
        href: '/sluzby/web-a-seo-pre-zdravotnictvo',
    },
    {
        key: 'D', pilier: 'Healthcare marketing', nazov: 'Doplnkové služby',
        otazka: 'Má ambulancia príjem, ktorý nezávisí od úhrad zdravotných poisťovní?',
        suvislost: 'Príjem mimo poisťovní zvyšuje rezervu ambulancie a nezávislosť od zmlúv.',
        href: '/business-partner/samoplatcovske-sluzby',
    },
    {
        key: 'F', pilier: 'Prevádzka a manažment', nazov: 'Personál a zastupovanie',
        otazka: 'Je dohodnuté, kto vás zastúpi, ak budete tri mesiace mimo ambulancie?',
        suvislost: 'Ak stojí všetko na vás, výpadok zastaví príjem ambulancie aj jej záväzky.',
        href: '/business-partner/naborovy-management',
    },
    {
        key: 'H', pilier: 'Prevádzka a manažment', nazov: 'Ekonomika firmy',
        otazka: 'Poznáte mesačný výsledok ambulancie skôr, než vám ho pošle účtovník?',
        suvislost: 'Sem sa zbiehajú všetky oblasti. Bez čísel sa rozhoduje odhadom.',
        href: '/business-partner/financovanie-podnikania',
    },
    {
        key: 'E', pilier: 'Prevádzka a manažment', nazov: 'CRM + AI',
        otazka: 'Objednajú sa pacienti aj mimo ordinačných hodín, bez telefonátu sestre?',
        suvislost: 'Objednávanie mimo telefónu odbremení recepciu a pacient má termín aj večer.',
        href: '/sluzby/webova-aplikacia-ordevia',
    },
    {
        key: 'I', pilier: 'Majetok a štruktúra', nazov: 'Výber zisku a voľné prostriedky',
        otazka: 'Viete, akou cestou sa zisk firmy dostáva k vám a koľko z neho cestou ubudne na daniach a odvodoch?',
        suvislost: 'Spôsob výplaty z firmy ovplyvňuje dane, odvody aj budúci dôchodok.',
        href: '/sprava-a-ochrana-majetku/danove-poradenstvo',
    },
    {
        key: 'J', pilier: 'Majetok a štruktúra', nazov: 'Osobný majetok a investície',
        otazka: 'Máte majetok, ktorý by vám zostal, aj keby ambulancia prestala fungovať?',
        suvislost: 'Majetok mimo ambulancie chráni rodinu, keď prax nefunguje.',
        href: '/sprava-a-ochrana-majetku/architektura-majetku',
    },
    {
        key: 'K', pilier: 'Majetok a štruktúra', nazov: 'Dôchodok, nástupníctvo a rodina',
        otazka: 'Je jasné, kto a za akých podmienok prevezme prax, keď skončíte?',
        suvislost: 'Nástupca sa hľadá roky. Bez plánu prax pri odchode stráca hodnotu.',
        href: '/sprava-a-ochrana-majetku/nadacne-a-zverenecke-schemy',
    },
    {
        key: 'L', pilier: 'Majetok a štruktúra', nazov: 'Poistenie a riziká',
        otazka: 'Viete, aká suma je krytá, keby ste rok nemohli pracovať?',
        suvislost: 'Rok bez práce bez krytia dopadne na ambulanciu aj na rodinu.',
        href: '/business-partner/sprava-podnikatelskych-rizik',
    },
];

export type Odpoved = 'ano' | 'ciastocne' | 'nie';

export const ODPOVEDE: { value: Odpoved; label: string }[] = [
    { value: 'ano', label: 'Áno' },
    { value: 'ciastocne', label: 'Čiastočne' },
    { value: 'nie', label: 'Nie alebo neviem' },
];
