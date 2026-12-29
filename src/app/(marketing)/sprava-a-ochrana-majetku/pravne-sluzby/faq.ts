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
            "Nie. Posudzuje ich advokát zapísaný v Slovenskej advokátskej komore, s ktorým máte zmluvu priamo vy a ktorý sa riadi vašimi pokynmi. Mediconect zostaví zoznam zmlúv, vypíše z nich termíny tak, ako sú v zmluvách napísané, a pripraví podklady. Výklad zmlúv patrí advokátovi.",
    },
    {
        question: "Čo mám poskytnúť na začiatok?",
        answer:
            "Kópie zmlúv, ktoré chcete posúdiť. Stačí začať tromi najdôležitejšími, napríklad nájmom priestorov, zmluvou s poisťovňou a spoločenskou zmluvou.",
    },
    {
        question: "Kto uvidí moje zmluvy?",
        answer:
            "Advokát, ktorého viaže mlčanlivosť zo zákona, a Mediconect, s ktorým pred odovzdaním uzatvoríte dohodu o mlčanlivosti a zmluvu o spracúvaní osobných údajov. Advokát s Mediconectom o vašej veci komunikuje len s vaším súhlasom. Údaje zo zmlúv Mediconect použije len na tento účel; inú ponuku vám na ich základe pripraví, iba ak o ňu požiadate. Zmluvy môžete odovzdať aj priamo advokátovi.",
    },
    {
        question: "Dá sa zmluva po posúdení zmeniť?",
        answer:
            "Advokát navrhne zmeny a pripraví dodatok. Zmena však vyžaduje súhlas druhej strany, preto výsledok rokovania nikto nemôže zaručiť. Posúdenie vám ukáže, kde sú rizikové miesta a čo sa oplatí vyjednávať.",
    },
    {
        question: "Posúdi advokát aj zmluvy so zdravotnými poisťovňami?",
        answer:
            "Áno. Advokát posúdi, čo z nich vyplýva pre ambulanciu: lehoty, povinnosti a dôsledky ich porušenia. Čo sa dá vyjednať, závisí od druhej strany.",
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
            "Cenu poznáte pred začiatkom práce. Odmenu advokáta si dohodnete priamo s ním, podľa počtu zmlúv a rozsahu posúdenia. Mediconect si účtuje len prípravu prehľadu a podkladov a jej cenu vám oznámi vopred. Za odporučenie advokáta neplatíte nič. Úvodný rozhovor s Mediconectom je bezplatný, k ničomu vás nezaväzuje a nie je právnou radou.",
    },
];
