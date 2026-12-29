import type { FaqItem } from "@/lib/seo";

/**
 * Časté otázky k právnej imunite ambulancie. Server (page.tsx → FAQPage JSON-LD)
 * aj klient (PravneExtra.tsx) čítajú ten istý zoznam, aby sa nerozišli.
 * Bez čísel, cien a sľubov výsledku. Právne posúdenie robí advokát, nie Mediconect.
 */
export const PRAVNE_FAQ: FaqItem[] = [
    {
        question: "Posudzuje zmluvy Mediconect?",
        answer:
            "Nie. Právne posúdenie robí advokát zapísaný v Slovenskej advokátskej komore. Mediconect zostaví prehľad zmlúv a termínov, pripraví podklady a koordinuje prácu advokáta s ostatnými oblasťami vašej praxe.",
    },
    {
        question: "Čo mám poskytnúť na začiatok?",
        answer:
            "Kópie zmlúv, ktoré chcete posúdiť. Stačí začať tromi najdôležitejšími, napríklad nájmom priestorov, zmluvou s poisťovňou a spoločenskou zmluvou. Zmluvy obsahujú osobné údaje, preto sa pred odovzdaním dohodne mlčanlivosť a spracúvanie údajov.",
    },
    {
        question: "Dá sa zmluva po posúdení zmeniť?",
        answer:
            "Advokát navrhne zmeny a pripraví dodatok. Zmena však vyžaduje súhlas druhej strany, preto výsledok rokovania nikto nemôže zaručiť. Posúdenie vám ukáže, kde sú rizikové miesta a čo sa oplatí vyjednávať.",
    },
    {
        question: "Posúdite aj zmluvy so zdravotnými poisťovňami?",
        answer:
            "Posúdi sa, čo z nich vyplýva pre ambulanciu: lehoty, povinnosti a dôsledky ich porušenia. Čo sa dá vyjednať, závisí od druhej strany.",
    },
    {
        question: "Čo znamená posúdenie obchodných podmienok a webu?",
        answer:
            "Advokát skontroluje, či podmienky ambulancie (samoplatcovské služby, objednávanie a storno, cenník, reklamácie) a právne náležitosti webu (informácie o prevádzkovateľovi, osobné údaje, cookies, pravidlá propagácie zdravotných služieb, práva k textom a fotografiám) zodpovedajú tomu, ako ambulancia v skutočnosti funguje. Texty, vzhľad a vyhľadávateľnosť webu rieši Mediconect v oblasti Web a SEO pre zdravotníctvo.",
    },
    {
        question: "Na čo si dať pozor pri zmluve s dodávateľom softvéru?",
        answer:
            "Na štyri veci: komu patria dáta, ako ich získate pri ukončení zmluvy, čo sa stane pri výpadku služby a kto zodpovedá pri úniku osobných údajov. Ak dodávateľ spracúva údaje pacientov, musí mať s vami zmluvu o spracúvaní osobných údajov. Advokát posúdi, čo vyplýva z vašej zmluvy a čo sa dá vyjednať.",
    },
    {
        question: "Kedy má takéto posúdenie zmysel?",
        answer:
            "Pred podpisom dôležitej zmluvy, pred založením holdingu, pred predajom praxe a pri zmene, napríklad keď prichádza nový spoločník, dodávateľ softvéru alebo sa mení nájom priestorov. Dá sa to urobiť aj pravidelne, bez konkrétneho podnetu.",
    },
    {
        question: "Koľko to stojí?",
        answer:
            "Cenu dohodneme po úvodnom rozhovore, ešte pred začiatkom práce. Závisí od počtu zmlúv a od toho, čo sa má posúdiť. Úvodný rozhovor je bezplatný a k ničomu vás nezaväzuje.",
    },
];
