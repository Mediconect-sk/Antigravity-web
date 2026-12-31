## 2026-12-31 – Článok o DPH: vlastná titulná fotka

**Čo sa zmenilo**: Článok `/blog/dph-v-ambulancii` má novú titulnú fotku: fonendoskop na kalkulačke (Unsplash, Marek Studzinski, photo-1708449903767-c4e97772c26e, licencia Unsplash). Súbory `public/images/blog/dph-v-ambulancii/cover.webp` (1600 × 900) a `cover-og.jpg` (1200 × 630 pre zdieľanie). Fotka estetického zákroku zostáva v texte článku pri časti o estetike.

**Prečo**: Viktor 31. 12. 2026 („Fotka“). Titulnou fotkou bola fotka injekcie do pier, ktorá sa pri zdieľaní na LinkedIne a Facebooku ukazovala ako náhľad článku o DPH a k téme sa nehodí.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `public/images/blog/dph-v-ambulancii/cover.webp`, `public/images/blog/dph-v-ambulancii/cover-og.jpg`, `CHANGELOG.md`.

**Pozor na**: LinkedIn a Facebook si náhľad ukladajú. Príspevky zverejnené pred touto zmenou si ponechajú starý obrázok; nové zdieľania ukážu novú fotku. `estetika-zakrok-og.jpg` sa už nepoužíva, ostáva v repozitári (súbory sa bez súhlasu nemažú).

## 2026-12-31 – Zverejnený článok o DPH pre lekárov (autor Ing. Jakub Buchel, BILVAO)

**Čo sa zmenilo**: Článok `/blog/dph-v-ambulancii` je zverejnený, dátum 31. 12. 2026. Obsahuje všetky pripomienky autora, odkaz na aplikáciu BILVAO online a kvíz s tlačidlom na konzultáciu.

**Prečo**: Viktor 31. 12. 2026 12:56 („Zverejni dnes na blogu“), po súhlase autora.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

**Pozor na**: od 1. 1. 2027 je veta o tolerancii („urobte prvý krok do 31. decembra 2026“) neaktuálna – nahradiť januárovým znením autora (pozri záznam z 29. 12.).

## 2026-12-29 – Článok o DPH: aplikácia BILVAO a výber poštára na portáli FS

**Čo sa zmenilo**: Pri digitálnom poštárovi pribudol odkaz na aplikáciu partnera BILVAO online (https://online.bilvao.com/, pre neplatiteľov DPH prijímanie e-faktúr zadarmo). Veta o tolerancii uvádza ako prvý krok aj výber poštára na portáli finančnej správy („vyberte si ho na portáli finančnej správy alebo pošlite objednávku…“).

**Prečo**: Viktor 29. 12. 2026 („pridaj, doplň poštára“) – ponuka autora; finančná správa viaže toleranciu do 28. 2. 2027 na výber poštára na portáli do 31. 12. 2026.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `CHANGELOG.md`.

## 2026-12-29 – Článok o DPH: pripomienky autora (Ing. Jakub Buchel)

**Čo sa zmenilo**: Päť úprav podľa autora článku `/blog/dph-v-ambulancii`: tolerancia pri e-faktúre (prvý krok k zmluve s digitálnym poštárom do 31. 12. 2026, prijímanie do 28. 2. 2027 bez pokuty); úvod „…nesplní zákonnú povinnosť a e-faktúry od platiteľov DPH mu nemusia prísť“; zdroj pri e-faktúre doplnený o § 71 ods. 5; do obratu sa počíta aj predaj tovaru (lieky, pomôcky, kozmetika); lehota na registráciu päť pracovných dní odo dňa prekročenia, aj pri hranici 50 000 €.

**Prečo**: odborná kontrola autora pred zverejnením (29. 12. 2026).

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

**Pozor na**: veta o tolerancii platí v tomto znení len pri zverejnení do 31. 12. 2026. Pri zverejnení v januári 2027 ju treba nahradiť: „Kto do konca roka 2026 preukázateľne začal vybavovať zmluvu s digitálnym poštárom a prijímanie spustí do 28. februára 2027, pokutu nedostane. Ostatní by to mali vybaviť čo najskôr.“

## 2026-12-29 – Kvíz v článku o DPH: pri „Neviem“ tlačidlo na konzultáciu

**Čo sa zmenilo**: Komponent `AuditCheck` má voliteľné tlačidlo `warnCta` pod varovným vyhodnotením. V článku `/blog/dph-v-ambulancii` je pri aspoň jednom „Neviem“ text „Tieto otázky s vami prejdeme na bezplatnej konzultácii s naším daňovým partnerom BILVAO.“ (predtým odporúčanie obrátiť sa na vlastného účtovníka) a tlačidlo „Rezervovať bezplatnú konzultáciu“ na `/konzultacia` s UTM `blog / clanok / dph-v-ambulancii / kviz`.

**Prečo**: Viktor 29. 12. 2026 („konzultácia“) – lekár, ktorý odpovie „Neviem“, je najteplejší záujemca; nemá ísť k vlastnému účtovníkovi, ale na konzultáciu. UTM ukáže v CRM, že dopyt prišiel z kvízu v tomto článku.

**Dotknuté súbory**: `src/components/blog/AuditCheck.tsx`, `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

**Pozor na**: tlačidlo je obyčajný `<a>`, nie `next/link` – celé načítanie stránky je potrebné, aby `ZachytZdroja` uložil UTM značky. Bez `warnCta` sa komponent správa ako doteraz (článok o zubnej ambulancii sa nemení).

## 2026-12-25 – Článok o DPH: e-faktúra namiesto reklamy na začiatku

**Čo sa zmenilo**: Nadpis „Lekári a DPH od roku 2027: e-faktúra, oslobodenie a na čo sa zabúda“ (predtým „Lekári a DPH: platíte reklamu na Googli? Týka sa to aj vás“). Článok začína e-faktúrou, ktorá sa týka každého lekára, ktorý podniká; poradie: e-faktúra → čo je oslobodené → čo nie je → reklama a softvér zo zahraničia (s modelovým príkladom 300 €) → kedy sa stanete platiteľom. Upravený popis pre Google a poradie FAQ (e-faktúra prvá, reklama posledná). V zhrnutí je registrácia vopred spomenutá len pri softvéri z EÚ (pri softvéri mimo EÚ sa registrácia podľa § 7a nepodáva).

**Prečo**: Viktor 25. 12. 2026 – reklamu na Googli si platí len málo lekárov, nadpis a úvod nesmú stáť na nej.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

## 2026-12-25 – Článok o DPH: nadpis pre lekárov

**Čo sa zmenilo**: Nadpis článku `/blog/dph-v-ambulancii` je „Lekári a DPH: platíte reklamu na Googli? Týka sa to aj vás“ (predtým „… DPH sa týka aj vašej ambulancie“), titulok pre Google „DPH pre lekárov 2027: čo je oslobodené a kedy sa registrovať“ (predtým „DPH v ambulancii 2027…“).

**Prečo**: Viktor 25. 12. 2026 – z nadpisu musí byť jasné, že článok je pre lekárov; slovo „ambulancia“ sa v nadpisoch opakuje príliš často.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

**Pozor na**: Adresa článku (`dph-v-ambulancii`) sa zámerne nemenila.

## 2026-12-25 – Článok o DPH: digitálny poštár pri e-faktúre

**Čo sa zmenilo**: V časti „Od 1. januára 2027: e-faktúra aj pre neplatiteľov“ veta „Spôsob prijímania si dohodnite s účtovníkom.“ nahradená vetou „Na prijímanie potrebujete zmluvu s certifikovaným digitálnym poštárom (doručovacou službou). Výber prejdite s účtovníkom.“

**Prečo**: Bez zmluvy s digitálnym poštárom ambulancia e-faktúru neprijme; pôvodná veta to nepovedala. Návrh z pripomienok k článku, 25. 12. 2026.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `CHANGELOG.md`.

**Pozor na**: Do článku sa zámerne nepísala výška pokuty. Zdroje uvádzajú pokutu do 10 000 € (pri opakovaní do 100 000 €) za neoznámenie údajov z e-faktúr, čo sa týka platiteľov DPH; dolná hranica 100 € ani sankcia práve za chýbajúceho poštára u neplatiteľa overené neboli.

## 2026-12-25 – Článok o DPH: fotka a grafika

**Čo sa zmenilo**: Do článku `/blog/dph-v-ambulancii` pribudla fotka estetického zákroku z fotobanky Unsplash (aj ako titulná fotka pre zdieľanie), graf „Reklama za 300 € mesačne stojí 369 €“ (modelový príklad z úvodu článku) a infografika „Čo je od DPH oslobodené a čo nie“ zladená s opravami z predchádzajúceho zápisu (nájom priestorov nie je v zozname neoslobodených, predaj liekov a pomôcok s výnimkou pri ošetrení).

**Prečo**: Viktor 25. 12. 2026 – článok bol len text; fotka musí byť z fotobanky, nie generovaná AI.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `public/images/blog/dph-v-ambulancii/` (estetika-zakrok.webp, estetika-zakrok-og.jpg, reklama.webp, oslobodene.webp), `CHANGELOG.md`.

**Pozor na**: Fotka je z Unsplash (licencia Unsplash – komerčné použitie bez poplatku, uvedenie zdroja nepovinné, uvádzame ho v popise). Grafiky sú obrázky – pri zmene čísel v texte ich treba prekresliť.

## 2026-12-25 – Článok o DPH: oprava vecných chýb, nový nadpis a poradie

**Čo sa zmenilo**: Článok `/blog/dph-v-ambulancii` má nový nadpis „Platíte reklamu na Googli? DPH sa týka aj vašej ambulancie“, začína modelovým príkladom v eurách a reklama je hneď prvá časť. Opravené: nájom priestorov (spravidla oslobodený, ale vstupuje do obratu), e-faktúra (prijímať ju musí aj neplatiteľ), dôvod, prečo sa DPH z reklamy neodpočíta (registrácia podľa § 7a). Doplnené: softvér mimo EÚ, lieky použité pri ošetrení, lehota piatich pracovných dní, výnimka pre časť vzdelávania, päť otázok na kontrolu (`AuditCheck`) a otázka FAQ k e-faktúre. Blok Ordinačného indexu pod článkom je vo variante `marketing`.

**Prečo**: Pôvodný text mal nájom priestorov medzi zdaniteľnými službami, e-faktúru opisoval len pre platiteľov a výzva „DPH a dane ambulancie nastavujeme“ odporovala stránke Efektívna správa daní, kde je uvedené, že Mediconect daňové služby neposkytuje. Schválil Viktor 25. 12. 2026.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: Pred vydaním má finálne znenie potvrdiť autor Ing. Jakub Buchel. Pri metodickom pokyne k § 29 zámerne nie je rok: v texte je február 2012, zverejnený je pod dátumom jún 2016.

**Pozor na**: Text vychádza z právnej úpravy účinnej od 1. 1. 2027 vrátane zákona č. 335/2026 Z. z. (príležitostný nájom sa do obratu nezapočítava). Pri zmene hraníc obratu, sadzby alebo pravidiel e-faktúry článok aktualizovať.

## 2026-12-25 – Článok „DPH u lekára: oslobodenie neplatí na všetko“ (Jakub Buchel)

**Čo sa zmenilo**: Nový článok na blogu `/blog/dph-v-ambulancii`, autor Ing. Jakub Buchel (BILVAO), kategória Dane a majetok lekára, formát návod. Text podľa dodaného Wordu (myMedical – článok 2), doplnené: zhrnutie na začiatku, upozornenie k registrácii pred prvou kampaňou, odkazy na zákon o DPH pri každom paragrafe, tri otázky FAQ (schéma pre Google) a odkaz na službu Efektívna správa daní.

**Prečo**: Druhý článok partnera BILVAO pre lekárov; Viktor 25. 12. 2026.

**Dotknuté súbory**: `content/blog/dph-v-ambulancii.mdx`, `BLOG.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: Titulná fotka (`cover`) zatiaľ nie je – náhľad pri zdieľaní sa vygeneruje automaticky z názvu článku.

**Pozor na**: Článok vychádza z právnej úpravy k novembru 2026; pri zmene hraníc obratu alebo termínu e-fakturácie ho treba aktualizovať (`updated`).
## 30. 12. 2026 (neskoro vecer) - Dokoncenie zapracovania externeho auditu

**Co sa zmenilo:** meta popis stranky Financovanie liecby uz neobsahuje prislub vybavenia do 24 hodin; na stranke Affiliate a v jej meta popise odstranene formulacie o ekonomickom prinose z dovery pacientov (nadpis a ROUTES popis) - rovnaky dovod ako veta o autorite v predoslom zazname.

**Preco:** dokoncenie zmien schvalenych Vitom (PR #254) - formulacie ostali v metadatach (src/lib/seo.ts) a v jednom nadpise.

**Dotknute subory:** src/lib/seo.ts, src/app/(marketing)/sluzby/affiliate-spolupraca/Content.tsx.

## 30. 12. 2026 (vecer) - Zapracovanie overenych nalezov externeho pravneho auditu

**Co sa zmenilo:**
- Financovanie liecby: odstraneny prislub vybavenia do 24 hodin (novy zakon c. 312/2025 Z. z. o spotrebitelskych uveroch, ucinny 20. 11. 2026, obmedzuje reklamu zdoraznujucu rychlost ziskania uveru); veta o spracuvani zdravotnych udajov nahradena opacnou (zdravotne udaje sa pri ziadosti nespracuvaju - CCD II zakazuje ich pouzitie pri posudzovani uverovej schopnosti); doplnene povinne varovanie "Pozor! Pozicanie penazi stoji peniaze." a oznacenie, ze ide o uver od licencovaneho veritela.
- Affiliate: odstranena veta "Prepojime vas s pacientmi tak, aby ste profitovali vdaka svojej autorite." (konflikt s etickym kodexom zdravotnickeho pracovnika) a vyradena kategoria "Poskytovatel diagnostiky" (lekar s proviziou za odporucane vysetrenia = indukovana starostlivost). Rozhodol Vito.
- Zamestnanecke benefity: dochodkove sporenie preformulovane na sluzbu partnera MyLife (sektor DDS Mediconectu zanikol 12. 5. 2026 - overene v registri NBS).
- Naborovy management: sluzba zuzena na poradenstvo, inzerciu a nastroje - predvyber, uvodne rozhovory a odporucanie kandidatov odstranene (cinnosti naplnali definiciu sprostredkovania zamestnania za uhradu podla par. 25 zak. c. 5/2004 Z. z., na ktore Mediconect nema opravnenie); disclaimer nahradeny pravdivym popisom. Rozhodol Vito (variant zuzenia namiesto viazanej zivnosti).
- Blog (strategicka-reaktivacia-pacientskej-databazy): titulok opraveny z "prehliadok" na "rezervacii na preventivne prehliadky" (meral sa pocet rezervacii) a doplnena veta o autorstve kampane (februar 2025, pred zalozenim spolocnosti v juni 2025).

**Preco:** nalezy externeho pravneho auditu z 30. 12. 2026, nezavisle overene v ramci pravneho posudenia webu (projekt Pravny asistent). Schvalil Vito.

**Dotknute subory:** src/app/(marketing)/business-partner/financovanie-liecby/Content.tsx, src/app/(marketing)/sluzby/affiliate-spolupraca/Content.tsx, src/app/(marketing)/business-partner/zamestnanecke-benefity/Content.tsx, src/app/(marketing)/business-partner/naborovy-management/Content.tsx, content/blog/strategicka-reaktivacia-pacientskej-databazy.mdx.

**Pozor na:** ak sa sluzba naboru v buducnosti rozsiri spat o vyber kandidatov, treba najprv viazanu zivnost "sprostredkovanie zamestnania za uhradu".

## 30. 12. 2026 – Oprava pravnych udajov v zasadach OOU, cookies a paticke

**Co sa zmenilo:**
- Zasady OOU: adresa dozorneho organu zmenena z Hranicna 12 na Galvaniho 7/B, 821 04 Bratislava (UOOU sidli na novej adrese od 1. 6. 2026); oznacenie "Zodpovedna osoba" zmenene na "Kontaktna osoba" (konatel nemoze byt zodpovednou osobou podla cl. 37 GDPR - konflikt zaujmov); veta o prenosoch do tretich krajin formulovana pozitivne (GA a Meta Pixel prenasaju do USA na zaklade EU-US DPF); aktualizacny riadok doplneny.
- Zasady cookies: rovnaka oprava adresy UOOU; kontaktna osoba zjednotena na PhDr. Vitazoslava Struhara (predtym rozpor: cookies uvadzali Tomasa Kuchtu, zasady OOU Struhara); poznamka o aktualizacii.
- Paticka (SiteFooter): doplnene DIC 2122534216 a zapis v OR (OS Zilina, oddiel Sro, vlozka c. 87941/L) - povinne udaje podla par. 4 zakona c. 22/2004 Z. z.

**Preco:** nalezy pravneho posudenia webu z 30. 12. 2026 (projekt Pravny asistent, dokument Posudenie_Web_Mediconect_cely_obsah). Schvalil Vito.

**Dotknute subory:** src/app/(marketing)/ochrana-osobnych-udajov/Content.tsx, src/app/(marketing)/zasady-cookies/Content.tsx, src/components/SiteFooter.tsx.

**Co treba doplnit rucne:** rozhodnutie o zodpovednej osobe (DPO) - stanovisko sa pripravuje; ak sa DPO urci, texty sa upravia znova.

## 2026-12-29 – Právne služby: Právna imunita ambulancie

**Čo sa zmenilo**: Na stránke `/sprava-a-ochrana-majetku/pravne-sluzby` pribudla sekcia „Právna imunita ambulancie“ (kotva `#pravna-imunita`): úvod s upresnením, že nejde o beztrestnosť ani záruku výsledku, mapa dvanástich zmluvných vzťahov ambulancie (vrátane obchodných podmienok, obsahu webu a dodávateľov softvéru), deväť oblastí, ktoré posudzuje advokát, blok „Čo dostanete / Na rovinu“ a deväť častých otázok s FAQPage JSON-LD. V hlavičke je v podnadpise veta o kontrole už podpísaných zmlúv, karta „Zodpovednosť a nároky“ sa volá „Ochrana práv a nároky“, záverečná výzva je „Viete, čo všetko ste podpísali?“. Titulok a popis stránky pre Google sú prepísané.

**Prečo**: Viktor 29. 12. 2026: doplniť tému „Právna imunita“ – posúdenie existujúcich zmlúv a vzťahov a ochrana práv klienta, vrátane obchodných podmienok, obsahu webu a dodávateľov softvéru. Názov nadväzuje na „Ekonomickú imunitu ambulancie“. Slovo „audit“ sa nepoužíva (rozhodnutie z 11. 11. 2026).

**Dotknuté súbory**: `src/app/(marketing)/sprava-a-ochrana-majetku/pravne-sluzby/` (`Content.tsx`, `PravneExtra.tsx`, `faq.ts`, `page.tsx`), `src/lib/seo.ts`, `CHANGELOG.md`.

**Finálny text**: 30. 12. 2026 nahradený znením z Wordu od Viktora („finálny text na web“). Oblasti posúdenia sú v dvoch skupinách, pribudla otázka „Kto uvidí moje zmluvy?“, zmluvu s advokátom uzatvára klient priamo a Mediconect za odporučenie advokáta neprijíma ani neposkytuje odmenu. V úvode stránky je „overení advokáti“ nahradené znením „advokáti zapísaní v Slovenskej advokátskej komore“.

**Čo treba doplniť ručne**: pred zlúčením mať súhlas advokáta s tým, ako stránka opisuje jeho prácu; mať vzor zmluvy o mlčanlivosti a spracúvaní osobných údajov, lebo prehľad zmlúv zostavuje Mediconect.

**Pozor na**: „imunita“ v práve znamená výnimku z právnej zodpovednosti, preto musí upresnenie pod úvodom (nie beztrestnosť, nie záruka výsledku) zostať. Na stránke nesmú byť ceny, čísla ani sľub výsledku sporu; právne služby poskytuje advokát, Mediconect koordinuje.

## 2026-12-28 – Jednoznačná identifikácia firmy pre Google a AI

**Čo sa zmenilo**:
- Popis domovskej stránky (meta description aj `description` v Organization schéme) nesie schválený nadpis a podnadpis z 11. 11. 2026 a obchodné meno so sídlom: „Vy liečite. O prax, pacientov a majetok sa postaráme my. MediConect s.r.o. z Liptovského Mikuláša – jeden partner lekára od atestácie po odovzdanie praxe.“
- `sameAs` v štruktúrovaných dátach (Organization aj LocalBusiness) obsahuje aj výpis z obchodného registra (nové pole `REGISTRY_PROFILES` v `src/lib/seo.ts`, do pätičky nejde).
- Na stránke O nás pribudla pod textom veta s obchodným menom, adresou a IČO.

**Prečo**: Týždenná kontrola 28. 12. 2026: Prehľad od AI v Googli na dopyt „MediConect“ opisoval inú, podobne znejúcu značku a Mediconect nespomenul. Google navyše pri domovskej stránke ukazoval starý podnadpis („Vy sa venujete medicíne, my všetkému okolo“), lebo meta description ostal z času pred zmenou nadpisu. Viktor schválil úpravu 28. 12. 2026 („2. ano“).

**Dotknuté súbory**: `src/lib/seo.ts`, `src/app/(marketing)/o-nas/Content.tsx`, `CHANGELOG.md`.

**Pozor na**: Meno inej značky sa na web zámerne nepíše (pravidlo webu); odlíšenie robia identifikátory. Google zmenu prevezme až po ďalšom prechode stránok – po nasadení vyžiadať indexovanie domovskej stránky a /o-nas.

## 2026-12-21 – Počet odberateľov newslettera: viac ako 250

**Čo sa zmenilo**: Na úvodnej stránke pri newsletteri Efektívna ambulancia „viac ako 240 ľudí“ → „viac ako 250 ľudí“.

**Prečo**: Aktuálny počet odberateľov na LinkedIne podľa Viktora (21. 12. 2026).

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `CHANGELOG.md`.

**Pozor na**: Číslo sa neaktualizuje samo; pri ďalšom raste ho treba prepísať ručne. Stránka `/newsletter` počet neuvádza.

## 2026-12-16 – MyMedical je pre lekárov v nemocnici aj v súkromnej praxi

**Čo sa zmenilo**: V sekcii „Cesta lekára“ (domovská stránka a Pre lekárov) pribudla pod úvodom veta „Na celej ceste, v nemocnici aj vo vlastnej praxi, je s vami komunita lekárov MyMedical“ s odkazom. V `llms.txt` má MyMedical výslovne uvedené, pre koho je: lekári v nemocnici aj v súkromnej praxi, od rezidentúry po odovzdanie praxe.

**Prečo**: Google v AI odpovedi opisoval MyMedical ako „komunitu pre lekárov pracujúcich v nemocniciach (od rezidentúry až po dôchodok)“. Dôvod: v Ceste lekára bolo tlačidlo MyMedical iba pri ceste zamestnaného lekára (Rezidentúra – „prvé roky v nemocnici“, Špecialista, Primár, dôchodok „po odchode z nemocnice“) a nikde nebolo napísané, pre koho MyMedical je. Viktor 16. 12. 2026: MyMedical je pre všetkých lekárov.

**Dotknuté súbory**: `src/components/CestaLekara.tsx`, `src/app/llms.txt/route.ts`, `CHANGELOG.md`. Súvisiaca zmena popisu na www.mymedical.sk je v repozitári `anketa-lekari`.

**Pozor na**: Google prevezme nový opis až po ďalšom prechode stránok. Pri nových textoch o MyMedical vždy uvádzať obe skupiny lekárov, nie len jednu.

## 2026-12-15 – Počet odberateľov newslettera: viac ako 240

**Čo sa zmenilo**: Na úvodnej stránke pri newsletteri Efektívna ambulancia „viac ako 170 ľudí“ → „viac ako 240 ľudí“.

**Prečo**: Aktuálny počet odberateľov na LinkedIne podľa Viktora (15. 12. 2026).

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `CHANGELOG.md`.

**Pozor na**: Číslo sa neaktualizuje samo; pri ďalšom raste ho treba prepísať ručne.

## 2026-12-15 – Ikony partnerov na Výsledky a partneri

**Čo sa zmenilo**: Karty BILVAO a MyLife na `/vysledky` majú pri názve ikonu z webu partnera: BILVAO – ich ikona webu (`bilvao.com/icon.svg`), MyLife – symbol vystrihnutý z ich čierneho loga (`mylife_logo_black.svg`, len symbol bez nápisu). Súbory sú v `public/images/partneri/`.

**Prečo**: Viktor 15. 12. 2026: ikony z webov partnerov na kartách.

**Dotknuté súbory**: `src/app/(marketing)/vysledky/Content.tsx`, `public/images/partneri/bilvao.svg`, `public/images/partneri/mylife.svg`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: písomný súhlas BILVAO s použitím ich ikony (pri MyLife ide o prepojenú spoločnosť).

## 2026-12-15 – Výsledky a partneri: odborná prítomnosť a diskrétnosť

**Čo sa zmenilo**: Na `/vysledky` pribudli za partnermi: sekcia „Odborná prítomnosť“ s tromi podujatiami, kde Mediconect vystúpil (47. konferencia SSVPL – workshop „Ekonomická imunita ambulancie“, EURIPA Rural Health Forum v Cartagene s MUDr. Čajkom a MUDr. Molčanom, EUROPREV Forum v Madride za SSVPL), každé s fotkou a odkazom na článok na blogu; blok „Prečo nezverejňujeme všetkých klientov“; pod záverečnou výzvou odkaz na Ordinačný index. Text výzvy „Začnime auditom…“ nahradený „Začnime rozhovorom o vašej situácii…“ (slovo audit sa pri Indexe nepoužíva).

**Prečo**: Vystúpenia na odborných podujatiach sú pre lekára najsilnejší dôkaz, no boli len v blogu. Viktor schválil 15. 12. 2026.

**Dotknuté súbory**: `src/app/(marketing)/vysledky/Content.tsx`, `CHANGELOG.md`.

**Pozor na**: Logá SSVPL, WONCA/EUROPREV a EURIPA sa nepoužívajú bez súhlasu organizátorov. Blok o diskrétnosti zodpovedá zmluve o mlčanlivosti (pozri FAQ Ordinačného indexu).

## 2026-12-15 – Výsledky a partneri

**Čo sa zmenilo**: Stránka `/vysledky` sa volá „Výsledky a partneri“ (menu v pilieri Pacienti a reputácia, pätička, 404, titulok v `seo.ts`, nadpis stránky). Pred záverečnou výzvou pribudla sekcia „Kto robí odborné veci“ s dvoma partnermi: BILVAO s. r. o. (účtovníctvo, mzdy, personalistika, ekonomické analýzy; výslovne bez daňového poradenstva) a MyLife Slovensko, a.s. (finančné plánovanie a správa majetku, reg. č. NBS 279452, prepojená spoločnosť, s regulačnými údajmi Mediconectu). Adresa stránky sa nemení.

**Prečo**: Web stál na jednom dôkaze a nemenoval nikoho, kto kryje odbornosť. Viktor 15. 12. 2026 schválil premenovať Výsledky namiesto novej položky v menu a doplniť partnerov s presným znením.

**Dotknuté súbory**: `src/app/(marketing)/vysledky/Content.tsx`, `src/lib/seo.ts`, `src/components/SiteHeader.tsx`, `SiteFooter.tsx`, `src/app/not-found.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: advokát (názov a súhlas s uvedením menom) a referencie lekárov (CHIRAGO, MUDr. Čajka, dr. Makara po spustení nových webov, so súhlasom).

**Pozor na**: BILVAO sa nesmie spájať s daňami (zmluva, bod 8.3). Číslo NBS 279452 pre MyLife dodal Viktor, verejne nebolo overené.

## 2026-12-15 – Web nesľubuje vlastného daňového partnera

**Čo sa zmenilo**: Všade, kde web uvádzal „daňového partnera“, „partnerskú daňovú kanceláriu“ alebo „členov Slovenskej komory daňových poradcov“ ako súčasť služby Mediconectu, teraz hovorí o **vašom (klientovom) daňovom poradcovi**. Mediconect daňové služby neposkytuje a koordinuje len súvislosti s ostatným plánom. Dotknuté: Správa a ochrana majetku a jej podstránky (Efektívna správa daní, Holdingová štruktúra, Architektúra majetku, Nadačné schémy, Lifestyle property), Obchodné partnerstvo, Predaj kmeňa a praxe, O nás, Ordinačný index (tabuľka rolí, záverečný text, FAQ), Pre lekárov, karta piliera Správa majetku, `seo.ts` (popisy a názov služby), `llms.txt`. Advokát ostáva (Mediconect ho má).

**Prečo**: Mediconect daňového poradcu nemá. BILVAO dane neposkytuje a nesmie s nimi byť spájaný (zmluva, bod 8.3). Web teda sľuboval službu, ktorú nemá kto vykonať. Viktor rozhodol 15. 12. 2026 tvrdenia upraviť.

**Dotknuté súbory**: pozri zoznam vyššie, `CHANGELOG.md`.

**Pozor na**: Keď Mediconect získa daňového poradcu (zápis do SKDP najskôr od januára 2027), dá sa „váš daňový poradca“ vrátiť na „náš daňový partner“; hľadaj v kóde „vaším daňovým poradcom“, „váš daňový poradca“ a „jeho daňovým poradcom“.

## 2026-12-15 – Pre lekárov: otázky zamestnaného lekára; karty pilierov aj pre zamestnaných lekárov

**Čo sa zmenilo**:
- Stránka Pre lekárov (`/pre-koho/pre-lekarov`): hneď za úvodom nová sekcia „Otázky, ktoré sa v nemocnici nepreberajú“ so štyrmi otázkami v prvej osobe (vlastná prax po atestácii, príjem, ochrana rodiny, dôchodok); každá vedie na príslušnú stránku. Úvod stránky ostal nezmenený.
- Karty pilierov (`ServicesNebula.tsx`, úvodná stránka a karusel): Business partner „Vlastná prax od rozhodnutia po prvého pacienta.“ (predtým „Vaša ambulancia od prvého dňa…“), Správa majetku „Čo zarobíte v medicíne, má pracovať pre vás a vašu rodinu.“ (predtým „v ambulancii“).

**Prečo**: Viktor chce pritiahnuť aj zamestnaných lekárov (15. 12. 2026); stránka, kam ich vedie tlačidlo z úvodu, nemala nič v ich slovách a karty hovorili len o ambulancii. Schválil len tieto tri zmeny, zvyšok stránky ostáva.

**Dotknuté súbory**: `src/app/(marketing)/pre-koho/pre-lekarov/Content.tsx`, `src/components/ServicesNebula.tsx`, `CHANGELOG.md`.

**Pozor na**: Otázky sú modelové, nie citácie klientov. Mediconect nemá daňového poradcu (BILVAO dane neposkytuje, zmluva bod 8.3), preto odpoveď o ochrane rodiny spomína len advokáta.

## 2026-12-15 – Predajné úpravy webu: pilier „Pacienti a reputácia“, nový nadpis, jedna cesta z úvodu, cena Indexu

**Čo sa zmenilo**:
- Pilier „Healthcare marketing“ sa na celom webe volá **„Pacienti a reputácia“**: hlavné menu, pätička, `/sluzby` (nadpis, štítok, titulok v `seo.ts`), štyri piliere na úvodnej a O nás, diagram partnera, Cesta lekára, Rýchla mapa, mapa vzťahov Ordinačného indexu, formulár záujmov, `llms.txt`, OG obrázok, stránka 404. Kategória v štruktúrovaných dátach služieb: „Patient Acquisition and Reputation“. Stránka pre kliniky má nadpis „Viac pacientov pre kliniky a polikliniky“.
- Úvodná stránka: nadpis „Vy liečite. My sa staráme o to, čo vás medicína nenaučila.“; podnadpis pre lekárov v nemocnici aj vo vlastnej ambulancii, „Začíname mapou vašej situácie, nie ponukou.“ (predtým „diagnózou“). Dve tlačidlá podľa situácie: „Mám ambulanciu: zmapovať ju v 12 otázkach“ (Rýchla mapa) a „Pracujem v nemocnici: kariéra a majetok“ (`/pre-koho/pre-lekarov`); konzultácia ostáva v plávajúcom tlačidle.
- Úvodná stránka: odišiel blok bezplatnej previerky webu; v procese spolupráce krok 02 „Audit“ → „Ordinačný index“, krok 03 „Strategický plán“ → „Implementačný plán“.
- Ordinačný index: nová otázka „Koľko Ordinačný index stojí?“ a veta v záverečnej výzve o pevnej jednorazovej cene, ktorú lekár pozná pred začiatkom, bez záväzku ďalšej spolupráce.

**Prečo**: Analýza predajného potenciálu webu (15. 12. 2026), Viktor schválil body 1, 2, 4 a 5:
- „Healthcare marketing“ v menu a nadpisoch zaraďoval Mediconect k marketingovým agentúram, čomu sa Viktor chce vyhnúť.
- Úvod ponúkal priveľa rôznych krokov; majiteľa ambulancie vedie cestou Rýchla mapa → Ordinačný index, zamestnaného lekára na stránku Pre lekárov (Viktor chce osloviť aj zamestnaných lekárov, nadpis preto nesmie hovoriť len o ambulancii).
- „Všetko ostatné“ skeptický lekár číta ako prázdny sľub a „diagnóza“ ide proti slovníku Ordinačného indexu (11. 11. 2026); „audit“ sa pri Indexe tiež nepoužíva.
- Bez akejkoľvek informácie o cene lekár do rozhovoru nejde. Suma sa na webe ďalej neuvádza (5. 12. 2026).

**Dotknuté súbory**: `src/lib/seo.ts`, `src/components/SiteHeader.tsx`, `SiteFooter.tsx`, `ServicesNebula.tsx`, `PartnerDiagram.tsx`, `CestaLekara.tsx`, `DokazATvar.tsx`, `src/app/(marketing)/HomeContent.tsx`, `sluzby/Content.tsx`, `ordinacny-index/Content.tsx`, `ordinacny-index/faq.ts`, `ordinacny-index/RelationMap.tsx`, `rychla-mapa-ambulancie/oblasti.ts`, `src/lib/zaujmy.ts`, `src/app/llms.txt/route.ts`, `src/lib/og.ts`, `CHANGELOG.md`.

**Pozor na**:
- Adresa `/sluzby` ostáva (odkazy a Google).
- SEO titulky stránok „Marketing pre …“ (ambulancie, kliniky, diagnostika, kúpele) sú zámerne nezmenené, ľudia tak hľadajú.
- Kľúčové slovo „healthcare marketing Slovakia“ v metadátach a „Healthcare Marketing“ v `knowsAbout` ostávajú (neviditeľné, pre vyhľadávače).
- `zaujmy.ts`: zmenil sa len nadpis skupiny vo formulári; možnosti, ktoré idú do CRM Ordevia, ostali rovnaké.

## 2026-12-14 – BILVAO už nie je na webe spájaný s daňami

**Čo sa zmenilo**:
- Stránka Efektívna správa daní (`/sprava-a-ochrana-majetku/danove-poradenstvo`): z právnej poznámky vypadla veta „Daňové a účtovné služby poskytuje partnerská spoločnosť BILVAO s. r. o.“. Ostáva: daňové poradenstvo poskytuje daňový poradca zapísaný v SKDP, Mediconect koordinuje + `FINANCE_DISCLOSURE`.
- „Partnerská účtovná a daňová kancelária“ a „daňový a účtovný partner“ sú na celom webe nahradené „daňovým partnerom“ (stránka Dane, prehľad Správy majetku, `Sections.tsx`, Holdingová štruktúra, O nás, Ordinačný index, popis a názov služby v `seo.ts`).
- Profil autora Ing. Jakuba Buchela: „partnerská účtovná kancelária“; rieši účtovníctvo, mzdy, personalistiku a ekonomické analýzy (predtým „účtovná a daňová kancelária“ a nastavenie výberu zisku).
- Článok *Ambulancia v s.r.o.*: zo záverečného rámčeka vypadla veta, že daňové a účtovné služby poskytuje BILVAO. Text článku a autor ostali.

**Prečo**: BILVAO v pripomienkach k zmluve o spolupráci (14. 12. 2026) vypustil daňové poradenstvo: neposkytuje ho a ani v najbližšom roku nebude. Mediconect ho v súvislosti s BILVAO nesmie uvádzať ani ponúkať – na webe, v článkoch, ponukách ani pri odporúčaní klientov (zmluva, bod 8.3). BILVAO ponúka len vedenie účtovníctva, mzdy, personalistiku a ekonomické analýzy. Spojenie „účtovná a daňová kancelária“ by čitateľ priradil k BILVAO, preto web hovorí len o daňovom partnerovi.

**Dotknuté súbory**: `danove-poradenstvo/Content.tsx`, `sprava-a-ochrana-majetku/Sections.tsx`, `holdingova-struktura/Content.tsx`, `o-nas/Content.tsx`, `ordinacny-index/Content.tsx`, `src/components/WealthAreas.tsx`, `src/lib/seo.ts`, `content/authors.ts`, `content/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze.mdx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: Mediconect potrebuje daňového partnera – člena SKDP. Kým ho nemá, stránka Dane sľubuje službu bez konkrétneho poskytovateľa.

**Pozor na**: BILVAO pri žiadnej daňovej téme nespomínať – ani v nových článkoch, rámčekoch či výzvach. Článok o s.r.o. ostáva pod menom autora (CEO BILVAO); ak autor požiada o zmenu, upraviť `author` v hlavičke článku.

## 2026-12-13 – Samoplatcovské služby: blok „Prečo to patrí lekárovi“

**Čo sa zmenilo**: Na stránke `/business-partner/samoplatcovske-sluzby` pribudla tmavá sekcia „Pacienta nezíska ten, kto ho lieči, ale ten, kto ho osloví prvý.“ hneď za sekciou „Pacienti už platia. Otázka je, komu.“ Vľavo text o tom, že komerčné poradne majú balík a cenu, ale nie sú lekári; vpravo štyri veci, ktoré vie len lekár (posúdiť príčinu, predpísať vyšetrenia hradené poisťovňou, zodpovedať za postup a dokumentáciu, rozhodnúť o liečbe).

**Prečo**: Viktor 13. 12. 2026 schválil, aby text z newslettra Efektívna ambulancia č. 2 bol aj na webe. Lekár má pochopiť, že komerčná poradňa mu odoberá pacienta, ktorého vie liečiť sám.

**Dotknuté súbory**: `src/app/(marketing)/business-partner/samoplatcovske-sluzby/Content.tsx` (nový komponent `PrecoLekar`).

**Čo treba doplniť ručne**: pred zverejnením musí mať Mediconect zazmluvneného nutričného terapeuta (text ho spomína ako súčasť balíka). Viktor to 13. 12. 2026 potvrdil.

**Pozor na**: nenamenovaný konkurent a žiadna konkrétna cena komerčnej poradne (porovnávacia reklama). Text hovorí len „stovky eur“. Názvy liekov sa neuvádzajú.

## 2026-12-12 – Efektívna ambulancia: ťažisko na úhradách od zdravotných poisťovní (Kontrola vykazovania a úhrad)

**Čo sa zmenilo**: Stránka `/business-partner/efektivna-a-ziskova-ambulancia` sa prepísala okolo novej služby „Kontrola vykazovania a úhrad“. Nový nadpis „Každý odpracovaný výkon má byť aj uhradený.“, schéma „Kde sa strácajú úhrady“ (výkon → vykázanie → kontrola poisťovne → úhrada, pod každým krokom miesto úniku), úvod o probléme, komu pomáhame, postup v štyroch krokoch (úvodný rozhovor, kontrola vzorky, návrh optimalizácie a opráv, zavedenie a sledovanie), štyri služby (kontrola vykazovania, návrh optimalizácie, oprava chýb, sledovanie úhrad), blok „Kde hľadáme“, blok „Čo sľubujeme a čo nie“, modelová situácia (označená ako fiktívna), šesť častých otázok v HTML aj ako FAQPage JSON-LD, nová fotografia a výzva na úvodný rozhovor. Doterajších osem oblastí efektívnej ambulancie (ekonomika, cenník, vyťaženie, procesy, nábor, administratíva, databáza, kľúčové čísla) ostalo ako pás „Ďalšie oblasti“. Titulok a popis v `ROUTES` sa zmenili na úhrady od poisťovní, adresa ostala. Karta na prehľade Business partner má nový slogan.

**Prečo**: Viktor 12. 12. 2026 zadal, aby stránka smerovala k službe lepšej preplatenosti úhrad od poisťovní (kontrola dávok, návrh optimalizácie, oprava chýb) a schválil návrh stránky. Adresu sme nechali kvôli SEO a doterajším odkazom. Názov „Kontrola vykazovania a úhrad“ namiesto „audit dávok“ je zámerný (slovo „audit“ sa pri službách Mediconectu nepoužíva, rozhodnutie z 11. 11. 2026). Titulok stojí na „uhradené“, nie na „vymožené“, pretože Mediconect nie je advokátska kancelária.

**Dotknuté súbory**: `src/app/(marketing)/business-partner/efektivna-a-ziskova-ambulancia/` (`Content.tsx`, `page.tsx`, nové `UhradyExtra.tsx` a `faq.ts`), `src/lib/seo.ts` (záznam v `ROUTES`), `src/components/BusinessPartnerAreas.tsx`, `public/images/business-partner/uhrady-poistovne-v1.webp`.

**Fotografia** (licencia Unsplash): Vitaly Gariev, photo-1758691462848-31a39258dbd8.

**Čo treba doplniť ručne**: pred spustením kampane musí byť pomenovaný človek alebo partner, ktorý kontrolu dávok reálne robí, a musí existovať vzor zmluvy o spracúvaní osobných údajov. Cenový model na web nepatrí a rozhoduje Viktor. Stránka sľubuje advokáta na spory, treba mať dohodnutého.

**Pozor na**: Na stránke nesmú byť čísla, percentá ani sľub konkrétnej sumy, a výslovne sa vykazujú len skutočne poskytnuté výkony. Zoznam v `faq.ts` číta server (JSON-LD) aj klient, upravuje sa len tam. Údaje o povinných poliach dávky a o spätných kontrolách poisťovne vychádzajú z verejných materiálov VšZP a súdneho rozhodnutia; pre ambulancie všeobecnej praxe ich treba pri prvých klientoch overiť.

## 2026-12-08 – Ordevia na domovskej stránke: výraznejšie ikony nástrojov

**Čo sa zmenilo**: Ikony v kartách „Web ambulancie, Sociálne siete, E-maily…“ boli malé (18 px) tenké čiary na bledom štvorci a na mobile splývali s kartou. Teraz je každá ikona 28 px v tmavej dlaždici 56 px (prechod z navy do tmavého tyrkysu, tyrkysový symbol, jemný tieň a svetlý okraj). Nadpis aj popis sú o stupeň väčšie, na šírke od tabletu je ikona nad nadpisom, aby sa nadpisy nelámali.

**Prečo**: Viktor poslal snímku z mobilu so zadaním „tie ikony vylepši“; ikony nepôsobili ako súčasť značky a nebolo ich vidieť.

**Dotknuté súbory**: `src/components/OrdeviaNastroje.tsx`.

## 2026-12-08 – Ordevia CRM na domovskej stránke a Rýchla mapa ambulancie

**Čo sa zmenilo**:
- **Rýchla mapa ambulancie** (nová stránka `/rychla-mapa-ambulancie`): dvanásť otázok, jedna na každú oblasť Ordinačného indexu, odpovede Áno / Čiastočne / Nie alebo neviem. Po vyplnení sa zobrazí mapa štyroch pilierov s dvanástimi oblasťami; oblasti bez odpovede „Áno" sú zvýraznené ako „Overiť", s jednou vetou o súvislostiach a odkazom „Ako s tým pomáhame" na stránku danej oblasti (rovnaké odkazy ako v mape na `/ordinacny-index`). Pod mapou výzvy „Dohodnúť úvodný rozhovor" a „Ako funguje Ordinačný index". Bez skóre, semaforu a poradia.
- Hlavné tlačidlo v úvode domovskej stránky je „Zmapovať ambulanciu v 12 otázkach" a vedie na Rýchlu mapu (dovtedy „Pozrieť mapu celej ambulancie" na `/ordinacny-index`). Na `/ordinacny-index` pribudol pod hlavným tlačidlom odkaz „Najprv si to skúste sami: Rýchla mapa v 12 otázkach, zadarmo".
- **Sekcia Ordevia CRM na domovskej stránke** (`OrdeviaNastroje`) pod štyrmi oblasťami: nadpis „Web, siete, pacienti aj recenzie. V jednom systéme.", schéma s CRM v strede a ôsmimi nástrojmi okolo (web, sociálne siete, e-maily, databáza a súhlasy, recenzie, objednávanie, prehľad dňa a chat, priania), karta „Vlastný AI marketér" so štítkom Pripravujeme, tri telefóny CRM a výzvy „Vyžiadať prístup do ukážky" a „Viac o Ordevii".
- Nové udalosti merania `mapa_zacata` a `mapa_dokoncena` (bez obsahu odpovedí, pri dokončení len počet oblastí na overenie).

**Prečo**: Viktor 8. 12. 2026 schválil bezplatný prvý krok za celú ambulanciu (nie len za marketing) ako predstupeň plateného Ordinačného indexu, dvanásť otázok aj názov „Rýchla mapa ambulancie". Mapa ukazuje len to, kde sa pozrieť; priority a poradie krokov ostávajú v platenom Implementačnom pláne. Ordevia CRM chcel Viktor na úvode zvýrazniť ako nástroj, ktorým Mediconect ambulanciu drží; mení to jeho rozhodnutie z 13. 10. 2026. Sekcia je pod štyrmi oblasťami, aby lekár Mediconect nezaradil medzi predajcov softvéru. Namiesto tvrdenia „jedinečný na trhu" (ORDEVIA.md, časť 5) stavia na porovnaní s tým, čo ambulancia používa dnes: „namiesto piatich nástrojov jeden".

**Dotknuté súbory**: `src/app/(marketing)/rychla-mapa-ambulancie/` (nové: `page.tsx`, `Content.tsx`, `oblasti.ts`), `src/components/OrdeviaNastroje.tsx` (nový), `src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/ordinacny-index/Content.tsx`, `src/lib/seo.ts` (záznam v `ROUTES`), `src/lib/track.ts`, `ORDEVIA.md`, `CHANGELOG.md`.

**Ako vyhodnotiť**: po 3–4 týždňoch porovnať vo Vercel Analytics `mapa_zacata`, `mapa_dokoncena` a `konzultacia_odoslana`; pomer dokončených máp k začatým ukáže, či nie je dvanásť otázok priveľa.

**Čo treba doplniť ručne**: nič.

**Pozor na**: odpovede Rýchlej mapy sú len v pamäti stránky, nikam sa neposielajú a do merania nesmú ísť. Oblasti a odkazy v `oblasti.ts` musia sedieť s `ordinacny-index/RelationMap.tsx`. Štítok Pripravujeme pri AI marketérovi odstrániť až po nasadení Publishera v Ordevii (ORDEVIA.md, časť 4). Na domovskej stránke sa cena Ordinačného indexu ani Ordevie neuvádza.

## 2026-12-08 – Holding a nadácie: nový obsah z koncepcie MyMedical, schéma a fotografie

**Čo sa zmenilo**:
- `/sprava-a-ochrana-majetku/holdingova-struktura`: pod existujúcu sekciu holdingu pribudol `HoldingDoplnok` (`src/app/(marketing)/sprava-a-ochrana-majetku/HoldingDoplnok.tsx`) – modelová schéma (majiteľ → holding → ambulancia, priestory, investície), cesta zisku v 4 krokoch s podmienkami § 13c (držba 24 po sebe nasledujúcich mesiacov, priamy podiel aspoň 10 %), dividenda podľa § 12 ods. 7 písm. c) zákona o dani z príjmov a blok „Prečo to riešiť včas“ s fotografiou podpisu zmluvy.
- `/sprava-a-ochrana-majetku/nadacne-a-zverenecke-schemy`: nová sekcia `NadacieSekcia` (`NadacieSekcie.tsx`) cez slot `extra` – formy rozdelené podľa cieľa (verejnoprospešný účel → nadácia; rodina a nástupníctvo → zverenecký fond v Česku, trust, zahraničné formy), tri roly schémy (zakladateľ, správca, oprávnená osoba), fotografia rúk rôznych vekových skupín a analógia s finančným riaditeľom.
- Opravené zavádzajúce formulácie: slovenské právo zverenecký fond nepozná (upravuje ho český Občiansky zákonník, zákon č. 89/2012 Zb.) a nadačný fond nie je samostatná forma, ale súčasť majetku nadácie (zákon č. 34/2002 Z. z., § 2 ods. 7, § 3). Texty „nadačné fondy“ sa nahradili v `nadacne-a-zverenecke-schemy/Content.tsx`, `Sections.tsx` (téma Prenos majetku), `WealthAreas.tsx` a v popise stránky v `src/lib/seo.ts`.

**Prečo**: Viktor poslal koncepciu MyMedical a požiadal o doplnenie obsahu a fotiek z fotobanky. Pri overovaní sa ukázalo, že pôvodné texty sľubovali „zverenecké a nadačné fondy“ ako domáce formy, čo nie je presné. Z koncepcie sa zámerne neprevzalo: počet „7 800 ambulancií“ (bez zdroja), tvrdenie o rozdiele „v státisícoch“ pri predaji fyzickou osobou, prah „nad 100 000 €“ ako nevyhnutnosť, „0 %“ dane, mená partnerov a konkrétnych jurisdikcií. Vek lekárov je z ministerstva zdravotníctva (2024, cez TASR), nie z koncepcie.

**Fotografie** (licencia Unsplash): `public/images/sprava-majetku/holding-podpis-zmluvy-v1.webp` – Vitaly Gariev, photo-1758518731462-d091b0b4ed0d; `public/images/sprava-majetku/nadacie-generacie-v1.webp` – Barnabas Piper, photo-1761233976686-f43410a4f5d8.

**Dotknuté súbory**: `HoldingDoplnok.tsx`, `NadacieSekcie.tsx`, `holdingova-struktura/Content.tsx`, `nadacne-a-zverenecke-schemy/Content.tsx`, `Sections.tsx`, `WealthAreas.tsx`, `src/lib/seo.ts`, dva nové `.webp`.

**Pozor na**: daňové pravidlá sa menia – texty uvádzajú len podmienky overené v zákone a vždy odkazujú na posúdenie daňovým partnerom. Fotografia rúk je čiernobiela (originál od autora, nie prefarbená).

## 2026-12-08 – Úvod: mapa celej ambulancie ako hlavný vstup, tvár pod úvodom, dôkaz pri marketingu

**Čo sa zmenilo** (domovská stránka):
- Hlavné tlačidlo v úvode je „Pozrieť mapu celej ambulancie“ a vedie na `/ordinacny-index`. Druhé tlačidlo je „Bezplatná 30-minútová konzultácia“ (vedie na `/konzultacia`). Nadpis H1 a text pod ním sa nemenia.
- Hneď pod úvodom je otázka Ordinačného indexu („Čo sa stane s ambulanciou, ak vy nebudete ordinovať tri mesiace?“) a pod ňou nová sekcia `TvarMediconectu`: fotka, meno a citát PhDr. Víťazoslava Struhára (citát prevzatý z článku `databaza-pacientov-aktivum`) s odkazom na O nás.
- Nová sekcia `DokazMarketing` za štyrmi oblasťami, tesne pred blokom previerky webu: merané čísla jednej kampane (Klient A, anonymizované: +42 % rezervácií na prevenciu, 1 618 oslovených pacientov, 71 % otvorených e-mailov, graf pred/po ako index 100 → 142) s nadtitulom „Healthcare marketing · výsledok z praxe“.
- Nové poradie sekcií: úvod → Ordinačný index → tvár → Cesta lekára → štyri oblasti → dôkaz z marketingu → previerka webu → Ako spolupracujeme → záverečná výzva → newsletter → pás MyMedical. Pás MyMedical bol dovtedy uprostred stránky.

**Prečo**: previerka úvodnej stránky 8. 12. 2026 (projekt Marketingový avatar). Úvod nemal meno človeka, najsilnejšia otázka stránky bola až vo 4. sekcii a jediný meraný výsledok bol len na podstránke Výsledky. Prvý návrh dával do úvodu previerku webu a prípad +42 %; Viktor ho zamietol, lebo by lekár Mediconect zaradil medzi marketingové agentúry. Preto úvod vedie na mapu celej ambulancie a dôkaz z marketingu aj previerka webu sú spolu až pri pilieri Healthcare marketing. Previerka webu ostáva vstupom v reklame (od 4. 1. 2027).

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `src/components/DokazATvar.tsx` (nový), `CHANGELOG.md`.

**Ako vyhodnotiť**: po 3–4 týždňoch porovnať vo Vercel Analytics návštevy `/ordinacny-index` z domovskej stránky a počet odoslaných konzultácií (`konzultacia_odoslana`) s obdobím pred zmenou.

**Čo treba doplniť ručne**: nič.

**Pozor na**: čísla v `DokazMarketing` musia ostať zhodné so stránkou `/vysledky` a s článkom `strategicka-reaktivacia-pacientskej-databazy`. Do úvodu nepatrí dôkaz ani výzva z jedného piliera. Cena Ordinačného indexu sa na webe naďalej neuvádza.

## 2026-12-08 – SEO: kratší titulok a popis článku o marketingu zubných ambulancií

**Čo sa zmenilo** (`content/blog/marketing-v-zubnej-ambulancii.mdx`, len frontmatter):
- `seoTitle`: „Marketing pre zubné ambulancie: prečo sa pacienti nevracajú a ako to zmeniť“ (75 znakov) → „Marketing pre zubné ambulancie: ako vrátiť pacientov“ (52 znakov, so sufixom „ | Mediconect“ 65).
- `description`: 166 znakov → 143 znakov: „Marketing pre zubné ambulancie: ako nastaviť recall, web a e-mail, aby sa pacienti vracali na preventívne prehliadky. Návod s plánom na 30 dní.“
- Nadpis H1, text článku ani adresa sa nemenia.

**Prečo**: podľa Google Search Console (CRM Ordevia, 9. 11.–6. 12. 2026) mal článok 71 zobrazení, priemernú pozíciu 5,3 a 0 kliknutí; pri 5. pozícii sa očakáva CTR okolo 5 % (3–4 kliknutia). Pôvodný titulok aj popis boli dlhšie, než Google zobrazí, a vo výsledkoch sa orezávali. Hlavný výraz ostáva na začiatku. Návrh SEO autopilota zo 7. 12. 2026, schválil Viktor („schváľ“, 8. 12. 2026).

**Dotknuté súbory**: `content/blog/marketing-v-zubnej-ambulancii.mdx`, `CHANGELOG.md`.

**Ako vyhodnotiť**: o 3–4 týždne po nasadení porovnať v Search Console CTR a kliknutia stránky `/blog/marketing-v-zubnej-ambulancii` s obdobím 9. 11.–6. 12. 2026 (71 zobrazení, 0 kliknutí, pozícia 5,3).

**Čo treba doplniť ručne**: nič.

**Pozor na**: Google môže zobraziť vlastný titulok či úryvok; zmena sa prejaví až po novom prehľadaní stránky.

## 2026-12-07 – Nová stránka „Samoplatcovské služby“ (náhľad)

**Výživa a pohyb a Prevencia+ bez „pripravujeme“ (7. 12. 2026, pokyn Viktora):** obe karty v sekcii „Pre dlhší život“ majú obsah služby (jedálniček a plán pohybu s terapeutmi zo siete; balíčky vyšetrení nad rámec hradenej prevencie) a nemajú štítok. Štítok „V aplikácii“ ostáva len pri Zdravej hmotnosti.

**Pozor na:** v kóde Ordevie (`patient-app/src/components/PreDlhsiZivotKarty.tsx`, overené 7. 12. 2026) sú Výživa a pohyb a Prevencia+ stále zástupné karty so štítkom „Pripravujeme“. Web preto netvrdí, že sú v aplikácii; opisuje ich ako služby programu.

**Pohybová terapia namiesto Overených partnerov (7. 12. 2026, pokyn Viktora):** do cesty pacienta pribudla zastávka Pohybová terapia (cena fyzioterapie 50 € / 40 € z verejného cenníka, obrázok `public/images/samoplatcovske/pohybova-terapia.webp` z prezentácie Zdravá hmotnosť), karta Overení partneri vypadla. Cesta má stále 7 zastávok.

**Bez zmienky o provízii (7. 12. 2026, pokyn Viktora):** zo stránky a mapy vzťahov vypadli všetky vety o tom, že lekár za odporúčanie doplnku, lieku alebo partnera neberie províziu (karta Doplnky výživy, pravidlá, právna poznámka).

**Bez nákladov, len hodnota balíčkov (7. 12. 2026, pokyn Viktora):** kalkulačka už nemá posuvník priamych nákladov a ukazuje príjem z balíčkov služieb za rok a mesačne; modelové karty ukazujú cenu × počet pacientov (program 195 € × 10 = 1 950 €, udržanie 40 € × 30 = 1 200 € mesačne); graf v sekcii „Prečo práve hmotnosť“ ukazuje príjem z balíčkov (1 950 € → 3 150 €). Lieky, ktoré si pacient hradí sám, sa nerátajú. Predvolený podiel v kalkulačke je 6 % (120 pacientov ročne = 10 mesačne), aby sedel s grafom a kartami. Zo stránky vypadli aj „bod zvratu“ a „pokrytie nákladov“.

**Fotka k infúznej terapii (7. 12. 2026, pokyn Viktora):** kreslený obrázok v ceste pacienta nahradila fotografia infúzneho vaku na stojane `public/images/samoplatcovske/infuzna-terapia.webp` (Unsplash, Marcelo Leal, photo-1516574187841-cb9cc2ca948b, licencia Unsplash).

**Cesta pacienta a bez predaja (7. 12. 2026, pokyn Viktora):** sekcia služieb je teraz zvislá cesta so 7 zastávkami s obrázkami (`CestaPacienta`): diagnostika, liečba obezity, výživové poradenstvo, doplnky výživy, infúzna terapia, komerčné poistenie, overení partneri. Obrázky: diagnostika, doplnky, partneri a poistenie sú fotky, ktoré web už mal (`public/images/affiliate/`, `business-partner/financovanie-podnikania.webp`); liečba obezity a výživové poradenstvo sú z Viktorovej prezentácie Zdravá hmotnosť (`public/images/samoplatcovske/`); infúzna terapia má kreslený obrázok. Doplnky výživy už nemajú štítok „pripravujeme“ (zazmluvnený dodávateľ). Pri komerčnom poistení je v právnej poznámke `FINANCE_DISCLOSURE` (NBS). Zo stránky a mapy vzťahov sú vyradené všetky vety o tom, že ambulancia alebo lekár predáva a fakturuje: Viktor nechce, aby lekár pôsobil ako predajca. Lekár „vedie liečbu“, partnerov a administratívu zabezpečuje Mediconect.

**Graf namiesto fotografie (7. 12. 2026, pokyn Viktora):** v sekcii „Prečo práve hmotnosť“ je namiesto fotky lekára graf `PrijemGraf` – čo ambulancii zostane mesačne v prvých 6 mesiacoch programu (1 000 € → 1 900 €), z rovnakých predpokladov ako modelové karty (10 nových pacientov mesačne, 100 € z programu, 30 € z kontroly v udržaní). Fotka `samoplatcovske-sluzby.webp` sa na stránke už nepoužíva, súbor ostáva v repozitári.

**Prestavané 7. 12. 2026 večer na pokyn Viktora: obezita, výživa, doplnky, partneri, infúzie.** Viktor odmietol stavať kampane na pracovných prehliadkach a posudkoch (model 35 € / 17 €). Stránka je teraz postavená na piatich službách jedného programu: liečba obezity (program 3/6 mesiacov, aj sprevádzanie farmakoterapie, ktorú pacient hradí sám), výživové poradenstvo (terapeut z partnerskej siete Mediconectu), infúzna terapia (na žiadosť, po posúdení lekárom), doplnky výživy a overení partneri (oboje so štítkom „pripravujeme“). Nové sekcie: „Prečo práve hmotnosť“ (59 % Slovákov s nadváhou alebo obezitou – Ipsos cez noviny.sk; lieky na obezitu 100 – 400 € mesačne, poisťovne ich nepreplácajú – noviny.sk), „Jeden program, päť služieb“. Kalkulačka počíta program (predvolené 2 000 pacientov, 3 % ročne, 195 €, náklady 95 €), modelové karty: program 3 mesiace (195 € = verejné ceny nutričnej konzultácie 75 € + 3 × 40 €) a udržanie (kontrola 40 €); náklady sú pracovný predpoklad. Pravidlá prepísané na obezitu: platený program musí byť nad rámec hradenej starostlivosti (obezita je diagnóza), žiadna provízia lekárovi za doplnky, lieky ani partnerov, žiadna propagácia liekov verejnosti, zdravotné tvrdenia o doplnkoch podľa nariadenia (ES) č. 1924/2006. Mapa vzťahov `PrijmyMapa.tsx`: „Čo dostane pacient“ → ambulancia → „Kto to zabezpečí“ (terapeut, Conect, CRM, partneri). Vyradené: firmy, posudky, cestovná medicína, diagnostika, tretie strany. Nový titulok a popis v `seo.ts`.

**Pozor na:** doplnky výživy v aplikácii a overení partneri nie sú v nasadenej Ordevii (ORDEVIA.md, riadok 173: partneri sú produktový smer), preto „pripravujeme“; pred zverejnením rozhoduje Viktor, či takto ostanú. Názvy liekov sa na stránke nepoužívajú. Infúzne prípravky od Mediconectu sa nespomínajú (zámer je vo fáze konzultácie).

**Upravené 7. 12. 2026 po previerke predajnosti (Viktor vybral „Web“):** (1) hneď pod úvodom je výzva „Dohodnúť vstupnú konzultáciu“ s údajom „30 minút · bezplatne · nezáväzne“ a odkaz „Spočítať potenciál“ na kalkulačku; (2) kalkulačka s modelovými príkladmi je druhá sekcia stránky (predtým šiesta) a má pod sebou tlačidlo „Prejsť vlastné čísla na konzultácii“; (3) zdroje príjmu sú zoradené od služieb s vyššou cenou a opakovaným príjmom (programy, podporná terapia, diagnostika) po firmy a posudky, pri diagnostike je cena balíčka „35 € + laboratórium“ namiesto „EKG s popisom 15 €“; (4) „Čo obstojí a čo nie“ je samostatná sekcia s nadpisom; (5) opravené formulácie: podporná terapia „na žiadosť pacienta, po posúdení lekárom“ namiesto „ktorú neindikoval lekár“, nadpis „Rast z pacientov a hodín, ktoré už máte“ namiesto „Rast bez ďalších ľudí v čakárni“, „Pacient, s ktorého poisťovňou nemáte zmluvu“ namiesto „Samoplatca bez zmluvnej poisťovne“, „Sedem zdrojov príjmu“ aj v úvode a v mape vzťahov (predtým „služieb“), „Návštevy“ namiesto „Využití“, „zostane“ pri výsledkoch výpočtov. Šablóna `PillarPage` má nový voliteľný `cta.buttonText`; bez neho ostáva text „Dohodnúť úvodný rozhovor“, ostatné stránky sa nemenia.

**Prečo:** prvé čísla, ktoré lekár videl, boli 15 až 30 € a jediná výzva bola až na konci stránky. Veta o infúzii „ktorú neindikoval lekár“ bola na verejnom webe riziková a tvrdenie „bez ďalších ľudí v čakárni“ neplatilo pre firemné bloky ani posudky. **Zámerne nezmenené:** stav modulu Zdravá hmotnosť (zodpovedá ORDEVIA.md), cenové rozsahy „od 75 €“ a „30 – 200 €“ (údaje od Viktora), poloha odkazu na Ordinačný index pred záverečnou výzvou (rozhodnutie 11. 11. 2026). **Pozor na:** tretí modelový príklad pre program sa nedopĺňal, lebo priame náklady programu nie sú overené.

**Doplnené vizuály (na pokyn Viktora):** úvodná fotografia ako na ostatných stránkach Business partner (`public/images/business-partner/samoplatcovske-sluzby.webp`, Unsplash photo-1758691462123-8a17ae95d203, Vitaly Gariev, licencia Unsplash), mapa vzťahov `src/components/PrijmyMapa.tsx` (kto platí → ambulancia → web, Conect, CRM, návrat pacienta) v štýle PartnerDiagramu a dve obrazovky Ordevia Conect z ukážky connect-demo (výber služby, Moja cesta) v `public/images/samoplatcovske/`. Cenové rozsahy: programy od 75 €, podporná terapia 30 – 200 € (údaje od Viktora).

**Prepracované 7. 12. 2026 podľa podkladov od Viktora** (cenník všeobecnej ambulancie 9/2026 – anonymizovaný, prezentácia „Príjmy ambulancie mimo poisťovne“ v4, Pažitný a kol. 2025, Zdravá hmotnosť): nadpis „Príjmy ambulancie, ktoré neurčuje poisťovňa“, prehľad siedmich zdrojov príjmu s platiteľom a cenou, „Obstojí / Neobstojí“, interaktívna kalkulačka potenciálu kmeňa, modelové príklady a sekcia „Čo sa zmení pre platiaceho pacienta“ (cesta v Ordevia Conect a moduly Pre dlhší život so stavom). Položka v menu Business partner pod Efektívnou ambulanciou (schválené Viktorom). V ORDEVIA.md doplnený overený riadok o module Zdravá hmotnosť. Pozvánky na prevenciu sú označené „pripravujeme“ (Ordevia #5761). Čísla z prieskumu Advance (27 % / 50 %) zámerne nie sú na webe.

**Čo sa zmenilo:** nová podstránka `/business-partner/samoplatcovske-sluzby` na šablóne PillarPage: nadpis „Ktoré samoplatcovské služby sa vašej ambulancii oplatia?“, komu pomáhame, postup v štyroch krokoch, osem služieb, vizuálny modelový výpočet dvoch služieb (cena → náklady → príspevok) a právna poznámka. Záznam v `ROUTES` a `llms.txt`, odkaz zo stránky Efektívna ambulancia. Do hlavného menu a footera sa zatiaľ nepridáva (schválené menu).

**Prečo:** odporúčanie štúdie „Samoplatcovské služby v slovenskej ambulancii“ (29. 11. 2026) a Viktorov pokyn 7. 12. 2026 pripraviť náhľad.

Článok „Kedy sa databáza pacientov mení z kartotéky na aktívum“ odkazuje v sekcii o službách mimo poisťovne na novú stránku (namiesto Efektívnej ambulancie), aby odkaz išiel na web spolu so stránkou.

**Pozor na:** ceny Mediconectu (290 € / 790 €) ani rozpočty na reklamu sa nezverejňujú – v štúdii sú to hypotézy. Čísla v modeli sú zo štúdie (35 € / 18 €, 95 € / 40 €, 20 návštev).

**Dotknuté súbory:** `src/app/(marketing)/business-partner/samoplatcovske-sluzby/`, `src/lib/seo.ts`, `src/app/llms.txt/route.ts`, `src/app/(marketing)/business-partner/efektivna-a-ziskova-ambulancia/Content.tsx`.

## 2026-12-07 – Blog: článok „Databáza pacientov je aktívum, nielen kartotéka“

**Čo sa zmenilo**: Nový článok `content/blog/databaza-pacientov-aktivum.mdx` (autor Viktor Struhár, kategória E-mail a databáza pacientov, formát Návod) s vlastnými grafikami v `public/images/blog/databaza-pacientov-aktivum/`: obálka „kartotéka → aktívum“, porovnanie kartotéky a aktíva (namiesto tabuľky z podkladu), kolobeh pacienta v štyroch krokoch a modelový výpočet 1 500 → 816 → 653 → 163. Po Viktorovom doplnení z brožúry Mediconect: úvodná časť „Kedy je kartotéka aktívom: päť podmienok“ (aktuálny kontakt, súhlas, segmenty, plán komunikácie, meranie), Viktorov citát o kmeni 2 000 pacientov, prípadová štúdia všeobecného lekára (1 618 e-mailov, 98,52 % doručených, 70,89 % otvorených, +42,31 % rezervácií – rovnaké čísla ako na stránke Aktivácia databázy) a odsek o wishmailingu. Tabuľku nástrojov Viktor zamietol ako zbytočný pretlak informácií (7. 12. 2026). SMS pripomienky sa pri nástrojoch Ordevie neuvádzajú (ORDEVIA.md, časť 5: SMS kód existuje, produkčne sa nepoužíva). Neoverené štatistiky z brožúry (84 %, 42 € ROI, 99 % a pod.) a časť o monetizácii a cashbacku do článku zámerne nejdú. Nový MDX komponent `KonzultaciaCta` (tmavá karta s tlačidlom na /konzultacia a voliteľným druhým odkazom) v `src/components/blog/MdxComponents.tsx`. Do formulára konzultácie (`src/lib/konzultacia.ts`) pribudla téma „Chcem vrátiť pacientov z vlastnej databázy“ s otázkou na veľkosť databázy – sem vedie výzva na audit databázy (KMEŇ) z článku.

**Prečo**: Podklad od Viktora (lead magnet KMEŇ, LinkedIn 9. 12. 2026). Na webe sa „napíšte mi slovo KMEŇ“ nedá – formulár konzultácie nemá voľný text, preto vlastná téma, ktorá sa v CRM zapíše do `potreba_detail.tema = databaza`.

**Doplnené 7. 12. 2026 (4):** prípadová štúdia z článku vyradená (na pokyn Viktora), ostal len odkaz na `/sluzby/databaza-pacientov-a-jej-aktivacia#pripadova-studia`; úvodný obrázok a obrázok na zdieľanie prekreslené vo svetlom brande, aby sa neopakoval tmavý motív.

**Doplnené 7. 12. 2026 (3):** do sekcie o Ordevii edukačné e-maily (modul kampaní), komunikácia cez Správy v aplikácii, automatická žiadosť o recenziu a odbremenenie sestry; grafika rozšírená o krok „Po návšteve“. Bez čísel o úspore telefonátov (ORDEVIA.md, časť 5).

**Doplnené 7. 12. 2026 (2):** nový nadpis „Kedy sa databáza pacientov mení z kartotéky na aktívum“ (URL bez zmeny), sekcia o príjmoch zo služieb mimo poisťovne podľa štúdie Samoplatcovské služby v slovenskej ambulancii (ceny z prieskumu cenníkov, modelový príspevok 17 €, pravidlá platiteľa, odkaz na mimoriadnu správu VOP) a záverečná sekcia „Ako to súvisí s Ordeviou“ s grafikou `ordevia-od-kontaktu-k-navsteve.webp` – len tvrdenia z tabuľky 4 v ORDEVIA.md (platby Ordevia nerobí, pripomienky kontrol a prevencie sa jej nepripisujú).

**Doplnené 7. 12. 2026:** sekcia „Priame platby: služby, ktoré poisťovňa nehradí“ (na pokyn Viktora): bez čísel a sľubov výnosu, s podmienkou súhlasu a zákazom cielenia podľa diagnózy. Grafiky prekreslené s väčším písmom.

**Pozor na**: Čísla sú overené k 7. 12. 2026 (NCZI máj 2025: 45,6 % dospelých na prevencii 2023–2024, 37,1 % žien na gynekologickej prevencii 2024; Cochrane 2013: 67,8 % → 78,6 %, 55 až 65 % nižší náklad podľa dvoch štúdií; Kheirkhah 2016: 18,8 % nedostavení a 196 USD, veteránske zdravotné centrum v USA). Prevencia „podľa diagnózy“ z podkladu je zámerne nahradená „podľa veku, pohlavia a plánu kontrol, ktorý určil lekár“ – pripomienky nenesú zdravotný údaj. Článok netvrdí, že tieto funkcie sú v Ordevii; virtuálna sestrička odkazuje na službu AI pre ambulanciu.


## 2026-12-01 – Ukážka naživo: Ordevia CRM a Conect hneď na skúšku

**Čo sa zmenilo**: Nová sekcia „Ukážka naživo" (`src/components/UkazkaNazivo.tsx`) podľa vzoru mygrep.sk: nadpis „Pozrite sa do Ordevie ešte dnes.", tri body (nezáväzne, vymyslená klinika, CRM aj aplikácia vedľa seba) a dve karty s krokmi – Ordevia CRM (Zadarmo, tlačidlo „Získať prístup do ukážky", QR) a Ordevia Conect (Bez prihlásenia, tlačidlo „Otvoriť ukážku Conect", QR). Na stránke Ordevie je hneď pod kartami produktov (kotva `#ukazka`) a nahrádza dva staršie boxy ukážky nižšie na stránke; na stránke CRM a automatizácie je pod schémou automatizácie (kotva `#ukazka-crm`).

**Prečo**: Viktor 1. 12. 2026 chcel „hook" ako na mygrep.sk – návštevník si systém pozrie hneď, bez čakania na stretnutie, a potom sa mu ozveme.

**Funkcie nahradeného prvku**: boxy „Vyskúšajte si Ordeviu na vlastnej koži" a „Pozrite sa na Ordeviu očami pacienta" – tlačidlo na formulár (`demoUrl`), tlačidlo na ukážku Conect (`connectDemoUrl`), oba QR kódy a texty sú prevzaté do kariet; box „Prihláste sa do svojej Ordevie" pre pacientov ostal na pôvodnom mieste. Nič nezmizlo.

**Dotknuté súbory**: `src/components/UkazkaNazivo.tsx` (nový), `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `src/app/(marketing)/sluzby/crm-a-automatizacie/Content.tsx`, `ORDEVIA.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: krok „Ozveme sa vám" platí, lebo Ordevia pri každom vstupe do ukážky založí Mediconectu úlohu „Zavolať do 24 h" (ORDEVIA.md, časť 4). Ak by sa to v Ordevii zmenilo, treba upraviť aj text.

## 2026-11-30 – SEO: Doplnkové služby – regenerácia namiesto kozmetických salónov

**Čo sa zmenilo**: Stránka `/pre-koho/pre-doplnkove-sluzby-v-oblasti-zdravia` má nový titulok „Marketing pre zdravotnícke pomôcky, longevity a regeneráciu" (59 znakov, predtým 65 a Google ho skracoval) a nový meta popis (134 znakov) s hlavným výrazom na začiatku. Karta „Kozmetické salóny" je nahradená kartou „Regenerácia" (regeneračné centrá a štúdiá starostlivosti o telo), salóny zmizli aj z úvodu stránky, z bloku „Bez prázdnych sľubov" a z karty segmentu na stránke O nás.

**Prečo**: Search Console (posledných 28 dní do 29. 11. 2026): stránka mala 22 zobrazení s priemernou pozíciou 4,1 a 0 kliknutí. Pri 4. mieste sa čaká CTR okolo 7 %. Návrh pripravil pondelkový SEO autopilot. Viktor 30. 11. 2026 rozhodol, že kozmetické salóny na stránku nepatria („Salony urcite nie"), segment je zdravotnícke pomôcky, longevity a regenerácia, a že sa má zmeniť aj obsah stránky, nielen titulok, aby s ním sedel.

**Dotknuté súbory**: `src/lib/seo.ts` (ROUTES), `src/app/(marketing)/pre-koho/pre-doplnkove-sluzby-v-oblasti-zdravia/Content.tsx`, `src/app/(marketing)/o-nas/Content.tsx`, `CHANGELOG.md`.

**Ako vyhodnotiť**: o 3–4 týždne po nasadení porovnať v Search Console (stránka, 28 dní) CTR a kliknutia s východiskom 22 zobrazení / 0 kliknutí / pozícia 4,1. Do vyhodnotenia stránku ďalej neupravovať.

**Čo treba doplniť ručne**: nič.

**Pozor na**: fotka segmentu (`doplnkove-sluzby.webp`, rehabilitácia s fyzioterapeutom) zostala; pri regenerácii netvrdiť zdravotné účinky.

## 2026-11-30 – Stránka Newsletter: rovnaký podtext ako na úvode

**Čo sa zmenilo**: Podtext v hlavičke stránky `/newsletter` znie „To, čo vás na medicíne neučili. Podnikanie, riadenie ambulancie, marketing, AI, financie a ochrana majetku." (rovnako ako box newslettra na úvode a pod článkami). Popis stránky pre vyhľadávače: ten istý text + „Každé 2 týždne priamo do e-mailu, odhlásenie jedným kliknutím."

**Prečo**: Pri zmene podtextu 30. 11. 2026 sa zmenil len box na úvode; stránka newslettra mala starý text (Viktor, 30. 11. 2026).

**Dotknuté súbory**: `src/app/(marketing)/newsletter/Content.tsx`, `src/lib/seo.ts`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: podtext newslettra je na troch miestach (úvod `HomeContent.tsx`, stránka `/newsletter`, články `blog/[slug]/page.tsx`); pri zmene upraviť všetky.

## 2026-11-30 – Newsletter v menu, v päte a pod každým článkom blogu

**Čo sa zmenilo**: Stránka `/newsletter` je v menu (O nás → Newsletter, na počítači aj v mobilnom menu) a v päte webu (stĺpec s odkazmi O nás, Výsledky, Blog). Pod každým článkom blogu (za boxom autora) je sekcia „Newsletter Efektívna ambulancia" s podtextom a formulárom na prihlásenie (`NewsletterPrihlasenie`, rovnaký ako na stránke `/newsletter`).

**Prečo**: Na stránku newslettra neviedol žiadny odkaz a čitatelia článkov sa nemali kde prihlásiť (Viktor, 30. 11. 2026, propagácia newslettra).

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`, `src/app/(marketing)/blog/[slug]/page.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: prihlásenie ide cez `/api/newsletter` do CRM Ordevia, potvrdzovací e-mail posiela CRM.

## 2026-11-30 – Newsletter na úvode: počet odberateľov na LinkedIne

**Čo sa zmenilo**: Namiesto počtu sledujúcich Viktorovho profilu je pod podtextom newslettra odkaz na newsletter Efektívna ambulancia na LinkedIne: „Na LinkedIne ho odoberá viac ako 170 ľudí · vychádza každé 2 týždne".

**Prečo**: Viktor chcel ukázať počet odberateľov newslettra. Na LinkedIne ich je 174 (overené 30. 11. 2026, newsletter vychádza každé 2 týždne); číslo je zaokrúhlené nadol, aby platilo aj neskôr. Zoznam odberateľov z webu v SmartEmailingu má zatiaľ 1 kontakt, preto sa nepoužíva.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: číslo sa neaktualizuje samo; pri náraste odberateľov ho treba ručne zvýšiť.

**Pozor na**: odkaz vedie na stránku newslettra na LinkedIne, nie na profil.

## 2026-11-30 – Newsletter na úvode: nový podtext a počet sledujúcich na LinkedIne

**Čo sa zmenilo**: Podtext boxu „Newsletter Efektívna ambulancia" na úvode znie: „To, čo vás na medicíne neučili. Podnikanie, riadenie ambulancie, marketing, AI, financie a ochrana majetku." Pod ním je odkaz na LinkedIn profil Víťazoslava Struhára s textom „sleduje na LinkedIne viac ako 1 100 ľudí".

**Prečo**: Zadanie Viktora z 30. 11. 2026. Počet je z osobného profilu (1 129 sledujúcich k 30. 11. 2026, zmerané v LinkedIne), zaokrúhlený nadol, aby platil aj neskôr. Firemná stránka Mediconect má zatiaľ 1 sledujúceho, preto sa jej počet nezobrazuje.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: číslo sa neaktualizuje samo (LinkedIn neposkytuje verejné rozhranie na počet sledujúcich); pri výraznom náraste ho treba ručne zvýšiť.

**Pozor na**: v texte je nezlomiteľná medzera v „1 100 ľudí", aby sa číslo na mobile nerozdelilo.

## 2026-11-29 – Stránka /newsletter: prihlásenie na newsletter Efektívna ambulancia (Ordevia #5231)

**Čo sa zmenilo**: Nová stránka `/newsletter` (`src/app/(marketing)/newsletter/`) s formulárom `NewsletterPrihlasenie` (meno nepovinné, e-mail, súhlas). Formulár volá existujúce `/api/newsletter`, ktoré po novom prijíma aj meno a zapíše ho do CRM (`web_mediconect_formular`). Po odoslaní stránka žiada potvrdiť odber v e-maile. Záznam v `ROUTES` (`src/lib/seo.ts`) pridáva stránku do sitemap, llms.txt a drobčekov.

**Prečo**: Viktor 29. 11. 2026 („postav“) – e-mailový newsletter Efektívna ambulancia potrebuje verejnú adresu na prihlásenie s potvrdením e-mailu (double opt-in). Na túto adresu odkazuje e-mail newslettra (`newsletter_prihlasenie_url` v CRM).

**Čo treba doplniť ručne**: Nič. Potvrdzovací e-mail posiela CRM Ordevia; web sa nasadzuje až keď CRM prihlásenia z webu spracúva.

**Zjednotený názov**: Viktor 29. 11. 2026 („zjednoť“) – newsletter sa na celom webe volá „Efektívna ambulancia“ (rovnako ako e-mail a LinkedIn). Zmenené: nadpis sekcie na domovskej stránke (`HomeContent.tsx`), zaškrtávacie políčko vo formulári konzultácie (`KonzultaciaFormular.tsx`) a previerky webu (`PrevierkaWebu.tsx`), komentár v `/api/newsletter`.

**Pozor na**: Merge do `main` až po zlúčení Ordevia #5371 – dovtedy CRM potvrdzovací e-mail neposiela a stránka by ho sľubovala zbytočne.

## 2026-11-29 – Meta Pixel po súhlase s marketingovými cookies

**Čo sa zmenilo**: Pribudol komponent `MetaPixel` (zapojený v `Analytics.tsx`). Načíta Meta Pixel až vtedy, keď je v `localStorage` `cookie_consent` uložený súhlas `marketing: true`, a reaguje aj na neskoršiu zmenu súhlasu (udelenie aj odvolanie). Posiela `PageView` a udalosť `Lead` pri odoslaní formulára (`dopyt_odoslany`, `kontakt_odoslany`, `konzultacia_odoslana`, `previerka_odoslana` v `trackEvent` v `src/lib/track.ts`), bez akýchkoľvek údajov z formulára. Do cookie zásad (`zasady-cookies`) pribudla veta o Meta Pixeli.

**Prečo**: Viktor 29. 11. 2026 – príprava kampane na previerku webu na Facebooku a Instagrame. Meta potrebuje vedieť, ktoré kliknutia skončili odoslaným formulárom; bez súhlasu návštevníka sa nesmie nič načítať (GDPR, čl. 6 ods. 1 písm. a), a nesmú ísť zdravotné údaje.

**Dotknuté súbory**: `src/components/MetaPixel.tsx` (nový), `src/components/Analytics.tsx`, `src/lib/track.ts`, `src/app/(marketing)/zasady-cookies/Content.tsx`, `.env.example`.

**Čo treba doplniť ručne**: nastaviť vo Verceli (projekt antigravity-web) premennú `NEXT_PUBLIC_META_PIXEL_ID` s ID datasetu `mediconect_web_dataset` z Meta Events Managera a spraviť nové nasadenie. Bez nej sa Pixel nenačíta vôbec.

**Pozor na**: Conversions API sa zámerne nepoužíva (len prehliadačový Pixel). Do `trackEvent` pre Meta nikdy neposielať parametre ani e-mail. Pred zapnutím premennej overiť v Meta Pixel Helperi, že pred súhlasom sa nič nenačíta.

## 2026-11-28 – Článok „Web ambulancie v roku 2027": rok 2027 a časť pre špecialistov aj všeobecných lekárov

**Čo sa zmenilo**: Do článku `content/blog/web-ambulancie-2026.mdx` pribudla časť 2 „Každý lekár potrebuje web z iného dôvodu" (súkromný špecialista – noví pacienti, zmluvný špecialista – objednávanie, všeobecný lekár – menej telefonátov) s grafikou `kazdy-lekar-iny-dovod.webp` a otázka v FAQ o všeobecnom lekárovi s plným počtom kapitovaných pacientov. Ďalšie časti sa prečíslovali na 3–7. Článok sa premenoval na „Web ambulancie v roku 2027" (súbor `content/blog/web-ambulancie-2027.mdx`, adresa `/blog/web-ambulancie-2027`); stará adresa `/blog/web-ambulancie-2026` trvalo presmeruje na novú (`next.config`). Obrázky zostali v priečinku `web-ambulancie-2026`, obrázok pre zdieľanie (`cover-og.jpg`) má v nadpise rok 2027.

**Prečo**: Viktor 28. 11. 2026 – je koniec roka 2026, článok má hovoriť o roku 2027; článok sa obracia na lekárov všeobecne; všeobecný lekár s kapitovanými pacientmi by mohol namietať, že web nepotrebuje, preto článok pomenúva iný dôvod pre každú skupinu.

**Pozor na**: Úhradu preventívnej prehliadky „nad rámec kapitácie" článok zámerne netvrdí – uvádza len nárok raz za dva roky (VšZP, revízne pravidlá VLD).

## 2026-11-28 – Blog: článok „Web ambulancie v roku 2026" (zverejnený)

**Čo sa zmenilo**: Nový článok `content/blog/web-ambulancie-2026.mdx` (autor Viktor Struhár, kategória Web a SEO, formát Návod) s vlastnými grafikami v `public/images/blog/web-ambulancie-2026/`: obálka „Nájdem → Uverím → Objednám sa", porovnanie cesty pacienta (web ako vizitka vs. web s objednaním), schéma „údaje na jednom mieste", porovnanie „WordPress so šablónou vs. web postavený v kóde" a ukážka „od webu po termín" so skutočnými ukážkovými obrazovkami CRM Ordevia a Ordevia Conect (fiktívne údaje z dema). Časť 6 porovnáva WordPress a web v kóde (zdroje W3Techs 24. 11. 2026 a Patchstack 2026), sekcia „Ukážka: ako sa web riadi v CRM Ordevia a Ordevia Conect" opisuje len funkcie overené v ORDEVIA.md. V texte je výzva `PrevierkaWebuOkno` (tlačidlo otvorí okno s formulárom previerky). Článok môže vo frontmatteri zapnúť `cta: previerka-webu` – pod článkom sa potom namiesto bloku Ordinačného indexu zobrazí celá sekcia previerky (`PrevierkaWebu`; typ `PostCta` v `src/lib/blog.ts`, vykreslenie v `src/app/(marketing)/blog/[slug]/page.tsx`). V `ORDEVIA.md` pribudli riadky o webe kliniky a prenose do profilu v Google, o obrazovke Web a týždennej správe v CRM a o rovnakých voľných termínoch v Conecte a na webe (overené v repozitári a registri migrácií Ordevie).

**Prečo**: Po článku o webe je prirodzený ďalší krok bezplatná previerka webu, nie Ordinačný index. Poradie je zámerné (Viktor, 24. 11. 2026): previerka webu ide pred ukážkou Ordevie – výzva v polovici článku s nadpisom z kampane „Pacient si vás vygoogli skôr, než zavolá. Čo uvidí?", druhá za kontrolným zoznamom, až potom sekcie o Mediconecte a Ordevii (bez vlastných tlačidiel, len odkazy), aby sa ponuky nebili a článok sedel s PPC kampaňou na previerku webu. Tlačidlo v `PrevierkaWebuOkno` je odteraz „Chcem previerku webu" (rovnako ako vo formulári).

**Pozor na**: Údaj o desiatich ambulanciách na Liptove je vlastné mapovanie Mediconectu (potvrdil Viktor 24. 11. 2026); v článku je tak aj označený.
## 2026-11-26 – UTM značky z formulárov do CRM (pôvod LinkedIn, Ordevia #5188)

**Čo sa zmenilo**: Formuláre konzultácie, previerky webu, kontaktného okna a newslettera na domovskej stránke posielajú s údajmi aj UTM značky uloženého zdroja návštevy (`utmPreCrm()` v `src/lib/zdroj.ts`). API ich overí schémou `UtmSchema` (`src/lib/utm.ts`) a `zapisDoCrm` ich zapíše do stĺpcov `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` tabuľky `web_mediconect_formular`.

**Prečo**: Viktor 25. 11. 2026 (Ordevia #5188) – dopyt z odkazu v newsletteri Efektívna ambulancia na LinkedIne má v CRM Mediconect pristáť ako kontakt s pôvodom LinkedIn a číslom vydania. CRM to už vie (Ordevia migrácia 400, na produkcii od 25. 11.), web však posielal zdroj iba ako text v poli `stranka`, z ktorého CRM pôvod nečíta.

**Dotknuté súbory**: `src/lib/utm.ts` (nový), `src/lib/crm.ts`, `src/lib/zdroj.ts`, `src/components/KonzultaciaFormular.tsx`, `src/components/PrevierkaWebu.tsx`, `src/components/ContactModal.tsx`, `src/app/(marketing)/HomeContent.tsx`, `src/app/api/{konzultacia,previerka,contact,newsletter}/route.ts`.

**Čo treba doplniť ručne**: nič. Odkaz do vydania newslettera: `https://www.mediconect.sk/konzultacia?utm_source=linkedin&utm_medium=newsletter&utm_campaign=efektivna-ambulancia&utm_content=cislo-N` (N = číslo vydania).

**Pozor na**: UTM stĺpce sa posielajú len vyplnené – dopyt bez UTM sa zapíše presne ako doteraz. Neplatné UTM (príliš dlhé, zlý tvar) sa potichu zahodia (`.catch(undefined)`), formulár kvôli nim nikdy nezlyhá. Zápis textového zdroja do `stranka` ostáva bez zmeny.

## 2026-11-25 – Konzultácia: zdroj návštevy do CRM a nepovinný newsletter

**Čo sa zmenilo**: Formulár „Čo dnes najviac riešite?" na `/konzultacia` posiela do CRM aj zdroj návštevy (`zdrojAkoText()` – UTM kampaň alebo odkiaľ návštevník prišiel), zapísaný do `stranka` ako `/konzultacia · linkedin / newsletter / efektivna-ambulancia · vstup …`. Pribudlo nepovinné nezaškrtnuté políčko „Pošlite mi aj newsletter Tajomstvo efektívnych ambulancií" so súhlasom v presnom znení `SUHLAS_NEWSLETTER`; pri zaškrtnutí `/api/konzultacia` zapíše do CRM aj riadok typu NEWSLETTER (rovnaký tok ako `/api/newsletter` a previerka). Meria sa `newsletter_prihlaseny` s miestom `konzultacia`.

**Prečo**: Viktor 25. 11. 2026 – do vydaní LinkedIn newslettera Efektívna ambulancia ide odkaz na `/konzultacia`. Bez zdroja CRM nevedelo, že dopyt prišiel z LinkedInu, a kto formulár vyplnil, nedostal sa do vlastnej e-mailovej databázy (LinkedIn adresy odberateľov nezdieľa).

**Dotknuté súbory**: `src/components/KonzultaciaFormular.tsx`, `src/app/api/konzultacia/route.ts`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič. Odkaz do LinkedIn vydania: `https://www.mediconect.sk/konzultacia?utm_source=linkedin&utm_medium=newsletter&utm_campaign=efektivna-ambulancia`.

**Pozor na**: zobrazený aj uložený text súhlasu je ten istý `SUHLAS_NEWSLETTER` (ako vo formulári previerky). Zlyhanie zápisu newslettera nezhodí dopyt.

## 2026-11-25 – Konzultácia: výber témy navrchu stránky a 11 tém namiesto 5

**Čo sa zmenilo**: Na `/konzultacia` je formulár „Čo dnes najviac riešite?" hneď pod úvodom (predtým až pod krokmi spolupráce a Ordinačným indexom). Namiesto piatich všeobecných volieb má 11 tém: zakladanie praxe, preberanie praxe / nástupca, noví pacienti, web a online objednávanie, telefóny a administratíva, tím a nábor, dane a právna forma, financovanie praxe a prístrojov, ochrana majetku a investovanie, ďalší krok lekára, niečo iné. Každá téma má vlastnú ikonu a 1–2 doplňujúce otázky.

**Prečo**: Viktor 25. 11. 2026 – lekárom sa neponúka iba web, ale bezplatná konzultácia k tomu, čo práve riešia. Na túto stránku vedú správy z Radaru lekárov aj P.S. v e-mailovej sérii previerky webu, preto musí lekár hneď vidieť a nájsť svoju tému.

**Ako to funguje**: Témy sú v `TEMY` (`src/lib/konzultacia.ts`). Každá patrí do jednej z piatich kategórií `potreba`, ktoré povoľuje databáza Ordevie (CHECK v migrácii 250) – rozšírenie preto nemení databázu. Zvolená téma ide do `potreba_detail.tema`, odpovede do ďalších kľúčov (odpoveď na otázku s id `tema` pod `tema_detail`). API overí, že téma existuje, patrí do odoslanej kategórie a všetky odpovede sú platné. Predmet e-mailu na info@mediconect.sk nesie názov témy.

**Dotknuté súbory**: `src/lib/konzultacia.ts`, `src/components/KonzultaciaFormular.tsx`, `src/app/api/konzultacia/route.ts`, `src/app/(marketing)/konzultacia/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: novú tému pridávaj iba do `TEMY` s existujúcou kategóriou `potreba`; nová kategória by vyžadovala migráciu v Ordevii (zmena CHECK = meniaca migrácia na Viktorovo schválenie). Pri financovaní a daniach formulár nič nesľubuje, iba zbiera tému rozhovoru.

## 2026-11-25 – Mobilná hlavička: viditeľné tlačidlo menu

**Čo sa zmenilo**: Tlačidlo rozbaľovacieho menu (hamburger) na mobile a tablete je výrazné tyrkysové tlačidlo 40 × 40 px s tmavou ikonou namiesto tenkej polopriehľadnej ikony. Na úzkych displejoch je logo nižšie (44 px pod 420 px šírky), okraj 16 px a karty Ordinačný index a Ordevia ukazujú len znak (text Ordinačného indexu až od 560 px, Ordevie od 640 px).

**Prečo**: Na iPhone (390 px) sa hamburger nezmestil a bol takmer neviditeľný, odrezaný za pravým okrajom (Viktor, 25. 11. 2026).

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: overené na šírkach 360, 390, 430, 560, 640 a 1024 px, že tlačidlo je celé vnútri obrazovky a stránka sa neposúva do strany. Pri pridaní ďalšieho prvku do mobilnej hlavičky treba šírky preveriť znova.

## 2026-11-24 – Formulár previerky: nepovinné prihlásenie na newsletter

**Čo sa zmenilo**: Formulár previerky webu (sekcia, vyskakovacie okno, `/previerka-webu`) má nové nezaškrtnuté políčko „Pošlite mi aj newsletter Tajomstvo efektívnych ambulancií" so súhlasom v presnom znení `SUHLAS_NEWSLETTER`. Pri zaškrtnutí `/api/previerka` zapíše do CRM aj riadok typu NEWSLETTER (so zdrojom kampane v `stranka`) – rovnaký tok ako `/api/newsletter`, takže kontakt sa nočnou synchronizáciou dostane do SmartEmailingu. Meria sa `newsletter_prihlaseny` s miestom `previerka-…`.

**Prečo**: Viktor 24. 11. 2026 – newsletter je na webe skrytá príležitosť; kto si dá preveriť web, je ideálny čitateľ a zostane v kontakte, aj keď nechce konzultáciu.

**Dotknuté súbory**: `src/components/PrevierkaWebu.tsx`, `src/app/api/previerka/route.ts`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Doplnené v ten istý deň**: názov newslettra je zjednotený na „Tajomstvo efektívnych ambulancií" – aj blok na úvodnej stránke (predtým „Zákulisie praxe") a komentár v `src/app/api/newsletter/route.ts` (rozhodnutie Viktora 24. 11. 2026).

**Pozor na**: Názov v SmartEmailingu (zoznam 83, šablóny e-mailov) treba držať rovnaký.

## 2026-11-24 – Vstupná stránka previerky na mobile: nadpis z reklamy nad formulárom

**Čo sa zmenilo**: Na `/previerka-webu` (komponent `PrevierkaWebu` s `hore`) je na mobile poradie nadpis → formulár → ukážka (predtým formulár → nadpis, takže lekár z reklamy nevidel vetu z reklamy). Na počítači sa rozloženie nemení. Ciferník v ukážke sa na úzkych obrazovkách (aj na /sluzby) zobrazuje nad ukazovateľmi, nie stlačený vedľa nich.

**Prečo**: Kampaň na Facebooku a Instagrame ide takmer celá cez mobil; lekár musí po kliknutí na reklamu hneď vidieť rovnakú vetu ako v reklame (Viktor, 24. 11. 2026).

**Dotknuté súbory**: `src/components/PrevierkaWebu.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Ľavý stĺpec používa `max-lg:contents`, aby jeho časti mohli na mobile obklopiť formulár; pri zmene štruktúry zachovať triedy `max-lg:order-1/2/3`.

## 2026-11-24 – Vstupná stránka previerky: ukážka skutočnej správy namiesto kariet, bez sekcie o Európe

**Čo sa zmenilo**: Na `/previerka-webu` sekciu „Čo previerka meria" (4 karty) nahradila „Takto vyzerá správa, ktorú dostanete" – dve strany zo skutočnej správy previerky (skóre a kľúčové čísla; snímky „sekundu po sekunde"). Klient je anonymizovaný: názov webu nahradený „Klient A", snímky jeho webu rozmazané. Sekcia „Kto za previerkou stojí" (fotka, EUROPREV, EURIPA) zo stránky vypadla.

**Prečo**: Viktor 24. 11. 2026 – lekár má vidieť, čo konkrétne dostane; sekcia o prednáškach v Európe na túto stránku nepatrí. Bezplatná previerka posiela rovnakú správu (potvrdil Viktor).

**Dotknuté súbory**: `src/app/previerka-webu/Content.tsx`, `public/images/previerka/ukazka-sprava-skore.webp`, `public/images/previerka/ukazka-sprava-rychlost.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Obrázky sú zo správy z 22. 11. 2026. Pri zmene vzhľadu správy ich treba vymeniť; nikdy nezverejňovať neanonymizovanú správu klienta.

## 2026-11-24 – Vstupná stránka previerky: logo vedie na úvod, e-mail v hlavičke

**Čo sa zmenilo**: Na `/previerka-webu` je logo v hlavičke odkazom na úvodnú stránku a vpravo vedľa telefónu pribudol e-mail info@mediconect.sk (na mobile len ikony). Klik na e-mail sa meria ako `klik_email`. Nadpis pre LinkedIn a základný variant: „Pôsobí váš web rovnako profesionálne ako vaša ambulancia?" (reputácia lekára namiesto obavy zo straty pacientov); variant pre Meta sa nemení, aby sa dali porovnať. Karty „Čo previerka meria" vysvetľujú, čo meranie znamená pre pacienta. V odrážkach formulára (aj na /sluzby) je termín dodania „Správa e-mailom do pár minút".

**Prečo**: Požiadavka Viktora 24. 11. 2026 – lekár z kampane má mať cestu na celý web a druhý kontakt; externé hodnotenie stránky ukázalo, že predáva meranie namiesto dobrého mena ambulancie a chýba termín dodania.

**Dotknuté súbory**: `src/app/previerka-webu/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: nič.

## 2026-11-24 – Vstupná stránka kampane „previerka webu", zdroj návštevy, firemný LinkedIn

**Čo sa zmenilo**: Nová stránka `/previerka-webu` pre platenú kampaň (Meta, LinkedIn): bez hlavného menu, formulár previerky hneď hore (na mobile pred ukážkou správy), pod ním čo previerka meria, kto za ňou stojí (EUROPREV, EURIPA), časté otázky. Nadpis podľa kanála: `?v=meta`, `?v=linkedin`, inak pôvodný. Stránka je `noindex` (organickým vstupom ostáva `/sluzby`). Formulár `PrevierkaFormular` (sekcia aj vyskakovacie okno) má nové nepovinné začiarknutie „Chcem výsledky prejsť na 20-minútovej konzultácii" – iba vtedy sa do CRM zapíše aj dopyt s úlohou „Zavolať do 24 h" (v stĺpci `stranka` je zdroj kampane). Web pri prvej návšteve ukladá zdroj (UTM, fbclid, li_fat_id, vstupná stránka, odkiaľ prišiel) – `src/lib/zdroj.ts`, `ZachytZdroja` v rozložení. Nové udalosti merania: `previerka_zacata`, `previerka_odoslana`, `previerka_konzultacia` (vlastnosť `miesto`: sluzby / okno / lp-meta / lp-linkedin). Firemná stránka LinkedIn (založená 24. 11. 2026, `linkedin.com/company/145515169`) pribudla do `SOCIAL_LINKS` – ikona v päte webu a `sameAs` v štruktúrovaných dátach.

**Prečo**: Rozhodnutie Viktora 24. 11. 2026 („postav", „nasaď") – stratégia kampane v projektovom dokumente `claude/mediconect-kampan-audit-webu-meta-linkedin.txt`, bod 11. LinkedIn reklama vyžaduje firemnú stránku.

**Dotknuté súbory**: `src/app/previerka-webu/page.tsx`, `src/app/previerka-webu/Content.tsx`, `src/components/PrevierkaWebu.tsx`, `src/components/PrevierkaWebuOkno.tsx`, `src/app/api/previerka/route.ts`, `src/lib/zdroj.ts`, `src/components/ZachytZdroja.tsx`, `src/app/layout.tsx`, `src/lib/track.ts`, `src/lib/seo.ts`, `src/components/SiteFooter.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Požiadavka do CRM Ordevia (previerka) sa zámerne NEMENÍ. Ukladanie zdroja kampane pri každej previerke (aj bez konzultácie) potrebuje úpravu v Ordevii (#4541), inak by neznáme pole mohlo previerku zablokovať. Pixel Meta a LinkedIn Insight Tag nie sú nasadené – až po založení reklamných účtov a len po súhlase v cookie lište.

## 2026-11-24 – Web a SEO: čísla bez zdroja nahradené vlastným meraním

**Čo sa zmenilo**: Na stránke Web a SEO pre zdravotníctvo (sekcia „Digitálny ekosystém, ktorý buduje dôveru") boli odstránené tvrdenia „Podľa Google sa každé dvadsiate vyhľadávanie týka zdravia", „Až 71 % pacientov…" a „Viac než 80 % dospelých…". Nahradili ich údaje z vlastného merania Mediconectu: z 10 ambulancií všeobecných lekárov v jednom okresnom meste na Liptove malo web 5 a online objednávanie žiadna (Google Mapy a weby ambulancií, november 2026).

**Prečo**: Čísla nemali overiteľný zdroj. Mediconect lekárom radí (blog, audit webu) nepoužívať neoverené štatistiky a nový audit ich na webe lekára označí ako riziko – vlastný web musí pravidlo dodržiavať. Rozhodol Viktor 24. 11. 2026.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/web-a-seo-pre-zdravotnictvo/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Údaj je k novembru 2026. Mesto ani ambulancie sa neuvádzajú. Pri aktualizácii znova zmerať, neodhadovať.

## 2026-11-24 – Previerka webu vo vyskakovacom okne (domovská stránka, blog)

**Čo sa zmenilo**: Nový komponent `src/components/PrevierkaWebuOkno.tsx` – tmavá výzva s tlačidlom „Chcem posúdenie webu", ktoré otvorí okno s formulárom previerky webu. Okno sa vykresľuje cez portál do `<body>` (nepôsobia naň štýly článku), zatvára sa krížikom, Esc aj kliknutím mimo. Formulár je vyčlenený do `PrevierkaFormular` v `src/components/PrevierkaWebu.tsx` (rovnaké polia vrátane povinného telefónu, rovnaké `/api/previerka`); `idPrefix="okno-"` drží id polí jedinečné. Sekcia previerky má kotvu `id="previerka-webu"`. Výzva je na domovskej stránke pod kartami služieb a v článku „Kde dnes pacienti hľadajú lekára" za piatimi krokmi; v MDX je dostupná ako `<PrevierkaWebuOkno title="…">text</PrevierkaWebuOkno>`.

**Prečo**: Formulár na konci stránky lekár ľahko prehliadne; tlačidlo ho otvorí tam, kde práve číta (Viktor, 24. 11. 2026). Okno sa zámerne otvára len kliknutím – automaticky vyskakujúce okná Google pri výsledkoch vyhľadávania penalizuje a web už má lištu cookies a dve plávajúce tlačidlá.

**Pozor na**: Stránky Healthcare marketing a Web a SEO tlačidlo nemajú – celý formulár majú hneď pod úvodom.

## 2026-11-24 – Previerka webu: povinný telefón a platný e-mail

**Čo sa zmenilo**: Formulár previerky webu (`PrevierkaWebu`) má nové povinné pole **Telefón**. Prehliadač aj server (`/api/previerka`) kontrolujú tvar čísla (slovenské a české čísla v bežných zápisoch), odmietnu zjavne zástupné čísla (napr. 0900 000 000) a do CRM ho posielajú v jednotnom tvare `+421…` v poli `telefon`. E-mail sa pred odoslaním prevedie na malé písmená. Pri chybe formulár ukáže konkrétnu vetu (napr. o telefóne) namiesto všeobecného „Neplatné údaje“. Súhlas pod formulárom aj zásady ochrany osobných údajov (nová časť 3.7 a doba uchovávania) uvádzajú telefón a kontaktovanie e-mailom alebo telefonicky k výsledku previerky. Veta „Žiadny obchodník vám nezavolá…“ a odrážka „Bez telefonátu“ sú odstránené, pretože by s novým účelom boli v rozpore.

**Prečo**: Viktor 24. 11. 2026: previerku si má záujemca stiahnuť iba pri zadaní platného e-mailu a telefónu ako povinného údaju. Správa (PDF) chodí iba na zadaný e-mail, takže ju dostane len ten, kto zadal funkčnú adresu. Zásady dovtedy previerku vôbec neuvádzali.

**Dotknuté súbory**: `src/lib/telefon.ts` (nový), `src/components/PrevierkaWebu.tsx`, `src/app/api/previerka/route.ts`, `src/app/(marketing)/ochrana-osobnych-udajov/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič na webe. CRM Ordevia začne telefón ukladať ku kontaktu až po zadaní Mediconect-sk/Ordevia (previerka: povinný telefón); dovtedy pole ignoruje a previerka beží ako doteraz. Text súhlasu uložený v CRM (`web_audit_nastavenie`) treba zosúladiť s novým textom na webe.

**Pozor na**: Číslo sa overuje iba tvarom, nie hovorom ani SMS. Text súhlasu a zásad je pracovné znenie – vyžaduje právne overenie.

## 2026-11-24 – Úvod: nová fotka piliera Healthcare marketing

**Čo sa zmenilo**: Karta Pilier 2 – Healthcare marketing má novú fotku: žena v kaviarni sa s úsmevom pozerá do telefónu, teplé prirodzené farby (Unsplash photo-1653762379954-8943c787e78b, licencia Unsplash), `public/images/proces/pilier-marketing-v4.webp`. Nahrádza čiernobielo prefarbenú verziu z toho istého dňa.

**Prečo**: Pôvodná fotka bola kriklavá, prefarbená čiernobielo zase nesedela medzi farebnými kartami (Viktor, 24. 11. 2026).

**Dotknuté súbory**: `src/components/ServicesCards.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: `pilier-marketing-v2.webp` a `-v3.webp` ostali nepoužité.

## 2026-11-24 – Úvod: tlmené farby fotky piliera Healthcare marketing

**Čo sa zmenilo**: Fotka na karte Pilier 2 – Healthcare marketing (telefón so sociálnymi sieťami) je prefarbená do tlmených tónov značky (tmavomodrá a sivotyrkysová, takmer bez sýtych farieb), súbor `public/images/proces/pilier-marketing-v3.webp`.

**Prečo**: Pôvodné farby (oranžová, ružová, farebné ikony) pôsobili kriklavo (Viktor, 24. 11. 2026).

**Dotknuté súbory**: `src/components/ServicesCards.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: `pilier-marketing-v2.webp` ostal nepoužitý.

## 2026-11-23 – Logo klienta Dr. GAJOS pre menu CRM Ordevia

**Čo sa zmenilo**: Pribudol súbor `public/logo/klienti/drgajos-ikona.png` (ikona 512 px z brand balíka Dr. GAJOS v3.0). Na web sa nikde nevykresľuje; slúži ako verejná adresa loga, ktorú používa CRM Ordevia v prepínači klientov (`workspace_config.logo_url` klienta GAJOS).

**Prečo**: Viktor chcel v menu CRM logá klientov (23. 11. 2026). GAJOS nemá vlastný web, odkiaľ by sa logo dalo načítať.

**Dotknuté súbory**: `public/logo/klienti/drgajos-ikona.png`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: súbor nepremenovávať ani nemazať – CRM naň odkazuje priamo adresou.

## 2026-11-23 – Ordevia Conect: snímky a popis podľa skutočnej aplikácie

**Čo sa zmenilo**: Na stránke Ordevie sú v sekcii „Takto vyzerá aplikácia pre pacienta" snímky zo skutočnej aplikácie moja.ordevia.sk (Domov, Ambulancie, Objednať, Schránka, Ja) namiesto snímok z ukážky s fiktívnou klinikou. Meno na snímkach je zmenené na „Michaela". Zoznam obrazoviek v karte „Pre pacienta" zodpovedá novej spodnej navigácii aplikácie (Domov, Ambulancie, Objednať, Schránka, Ja) a funkciám, ktoré v nej sú: žiadosť o recept, dokumenty, zastúpenia, viac kliník.

**Prečo**: Viktor chcel web zosúladiť s aktuálnou aplikáciou (23. 11. 2026); stará navigácia (Termíny, Príprava, Správy, Profil, Moja cesta, Návštevy) už neplatí.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `public/images/ordevia/connect/conect-*.webp`, `ORDEVIA.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: na snímkach sú skutočné ambulancie (CHIRAGO, MUDr. Čajka). Pri novom snímaní meno pacienta vždy nahradiť.

## 23. 11. 2026 – Previerka webu: CRM dostane adresu návštevníka

**Čo sa zmenilo**: Trasa `/api/previerka` posiela do CRM Ordevia adresu návštevníka (`x-previerka-klient-ip`) spolu so zdieľaným tajomstvom (`x-previerka-tajomstvo`, premenná `PREVIERKA_ZDIELANE_TAJOMSTVO`).

**Prečo**: CRM počíta limit 3 previerky na IP adresu za deň. Požiadavku posiela server webu, takže CRM videlo pre všetkých návštevníkov jednu adresu a celý web zvládol len 3 previerky denne. Schválil Viktor 23. 11. 2026.

**Dotknuté súbory**: `src/app/api/previerka/route.ts`, `.env.example`.

**Čo treba doplniť ručne**: `PREVIERKA_ZDIELANE_TAJOMSTVO` vo Verceli – rovnaká hodnota v projekte `antigravity-web` aj `ordevia` (Production). CRM hlavičku začne používať až po vydaní Ordevie so zmenou; dovtedy ju ignoruje a nič sa nepokazí.

**Pozor na**: bez zhody tajomstva CRM hlavičku ignoruje (ochrana pred podvrhnutím adresy) a limit sa počíta ako doteraz.

## 23. 11. 2026 – Previerka webu ukáže dôvod odmietnutia z CRM

**Čo sa zmenilo**: Keď CRM Ordevia previerku odmietne (napr. web alebo e-mail už bol za posledných 24 hodín preverený, alebo bol dosiahnutý denný limit), formulár na webe ukáže vetu, ktorú vráti CRM, namiesto všeobecného „Previerku sa nepodarilo spustiť“. Pri chybe servera (5xx) ostáva všeobecná veta.

**Prečo**: 23. 11. 2026 sa previerka pri skúške skončila všeobecnou chybou; v logoch bolo, že CRM vrátilo 429 (limit). Návštevník nevedel, že má skúsiť zajtra alebo iný web.

**Dotknuté súbory**: `src/app/api/previerka/route.ts`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: CRM počíta limit 3 previerky na IP adresu za deň podľa adresy, z ktorej príde požiadavka. Keďže požiadavku posiela server tohto webu, všetci návštevníci zdieľajú jednu adresu – rieši sa samostatne v Ordevii.

## 23. 11. 2026 – Microsoft Clarity zapnutá na mediconect.sk

**Čo sa zmenilo**: Vo Verceli (projekt `antigravity-web`, Production aj Preview) je nastavená premenná `NEXT_PUBLIC_CLARITY_ID` = ID projektu Clarity „mediconect.sk“. Komponent `Clarity.tsx` (pozri záznam o pridaní Clarity nižšie) sa tým aktivuje – skript sa načíta po súhlase s analytikou v cookie lište.

**Prečo**: Viktor 23. 11. 2026 schválil pripojenie Clarity, aby CRM Ordevia (sekcia Správanie návštevníkov a audit webu) dostávalo údaje o tom, kde sa návštevníci na webe zasekávajú.

**Dotknuté súbory**: len tento záznam; zmena je v nastavení Vercelu. Nasadenie po zlúčení tohto PR načíta novú premennú.

**Čo treba doplniť ručne**: nič na webe. V projekte Clarity je nastavené maskovanie **Strict** (overené 23. 11. 2026).

**Pozor na**: premenná `NEXT_PUBLIC_*` sa do webu dostane až pri novom zostavení – samotné uloženie vo Verceli nestačí.

## 2026-11-22 – Zamestnanecké benefity: iná fotka

**Čo sa zmenilo**: Karta Zamestnanecké benefity na `/business-partner` a úvod jej podstránky majú fotku usmiatej zamestnankyne pri okne v pokojnom prostredí (Unsplash photo-1484863137850-59afcfe05386, licencia Unsplash), `zamestnanecke-benefity-v3.webp`.

**Prečo**: Fotka tímu pri oslave sa Viktorovi nepáčila (22. 11. 2026).

**Dotknuté súbory**: `src/components/BusinessPartnerAreas.tsx`, `src/app/(marketing)/business-partner/zamestnanecke-benefity/Content.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: `zamestnanecke-benefity-v2.webp` ostal nepoužitý.

## 2026-11-22 – Business partner: nové fotky Náborový manažment a Zamestnanecké benefity

**Čo sa zmenilo**: Náborový manažment má fotku pohovoru s uchádzačom pri stole (Unsplash photo-1686771416317-b964cc4e0002), Zamestnanecké benefity fotku spokojného tímu pri spoločnom úspechu (Unsplash photo-1758691737138-7b9b1884b1db), licencia Unsplash. Platí pre karty na `/business-partner` aj úvody oboch podstránok. Súbory `naborovy-management-v2.webp`, `zamestnanecke-benefity-v2.webp`.

**Prečo**: Na prehľade sa opakovali motívy: notebook (Efektívna ambulancia aj Nábor) a kľúče (Štart aj Benefity). Viktor 22. 11. 2026 schválil výmenu.

**Dotknuté súbory**: `src/components/BusinessPartnerAreas.tsx`, `src/app/(marketing)/business-partner/naborovy-management/Content.tsx`, `src/app/(marketing)/business-partner/zamestnanecke-benefity/Content.tsx`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pôvodné súbory bez `-v2` ostali v repozitári nepoužité.

## 2026-11-22 – Financovanie liečby: vlastná fotografia

**Čo sa zmenilo**: Karta Financovanie liečby na `/business-partner` a úvod stránky `/business-partner/financovanie-liecby` majú vlastnú fotografiu modernej zubnej ambulancie s ošetrovacím kreslom (Unsplash photo-1704455306251-b4634215d98f, licencia Unsplash), `public/images/business-partner/financovanie-liecby.webp`, 1400 × 933.

**Prečo**: Karta používala rovnakú fotku ako Financovanie podnikania, na prehľade boli dve rovnaké fotky (Viktor, 22. 11. 2026).

**Dotknuté súbory**: `src/components/BusinessPartnerAreas.tsx`, `src/app/(marketing)/business-partner/financovanie-liecby/Content.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pri novej oblasti dať vlastnú fotku, nie požičanú od susednej karty.

## 2026-11-21 – Upravená fotka Viktora všade, medzera za „a.s.“

**Čo sa zmenilo**: Kontaktné okno, stránka Ďakujeme a autor článkov blogu používajú upravenú fotku z 21. 11. 2026 (`tim/viktor-struhar-v3.webp`, 900 × 1200). Na Správe a ochrane majetku pribudla v texte o MyLife medzera medzi „a.s.“ a „Pod jej správou“ (`{" "}` za `{MYLIFE.name}`). Rovnaká fotka je aj na myMedical (`img/viktor-struhar.jpg`).

**Prečo**: Jednotná fotka na všetkých miestach; JSX zahodí zalomenie riadku za premennou, takže slová sa zliali.

**Dotknuté súbory**: `src/components/ContactModal.tsx`, `src/app/dakujeme/Content.tsx`, `content/authors.ts`, `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: `viktor-struhar-v2.webp` ostal nepoužitý. Za premennou v JSX na konci riadku treba `{" "}`, inak chýba medzera.

## 2026-11-21 – Správa majetku: upravená fotka Viktora, popis pod fotkou

**Čo sa zmenilo**: V sekcii s citátom na Správe a ochrane majetku je upravená fotka, ktorú Viktor dodal 21. 11. 2026 (`tim/viktor-struhar-kancelaria-v3.webp`). Meno a funkcie sú pod fotkou v samostatnom páse, už nie sú cez fotku s prechodom do tmavej.

**Prečo**: Popis zakrýval ruky a hodinky.

**Dotknuté súbory**: `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: súbor `viktor-struhar-kancelaria-v2.webp` ostal v repozitári nepoužitý.

## 2026-11-21 – Nová fotografia Viktora na celom webe

**Čo sa zmenilo**: Fotografia PhDr. Víťazoslava Struhára je vymenená za novú, ktorú dodal 21. 11. 2026: kontaktné okno a stránka Ďakujeme (`tim/viktor-struhar-v2.webp`, 900 × 1200), sekcia so citátom na Správe a ochrane majetku (`tim/viktor-struhar-kancelaria-v2.webp`) a fotka autora pri článkoch blogu (`content/authors.ts`). Rovnaká fotka je aj na webe myMedical (e-mailová pozvánka).

**Prečo**: Viktor chcel aktuálnu fotku na mymedical.sk aj mediconect.sk.

**Dotknuté súbory**: `src/components/ContactModal.tsx`, `src/app/dakujeme/Content.tsx`, `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`, `content/authors.ts`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: staré súbory `viktor-struhar.webp` a `viktor-struhar-kancelaria.webp` ostali v repozitári nepoužité.

## 2026-11-21 – Správa a ochrana majetku: úrovne služieb ako kamenná pyramída

**Čo sa zmenilo**: Sekcia „Architektúra majetku“ na `/sprava-a-ochrana-majetku` má namiesto bielych kariet v tvare pyramídy prémiovú grafiku: štyri tmavé kamenné stupne so svetelnou tyrkysovou hranou (`public/images/sprava-majetku-pyramida-B.webp`, generované Figma AI, predmet bez osôb). Popisy úrovní (Wealth management, Private banking, Affluent, Retail) sú vpravo rovnomerne rozložené a spojené linkami so stupňami; na mobile sú pod obrázkom ako zoznam. Text sekcie je nad grafikou.

**Prečo**: Viktor chcel sekciu vizuálne vylepšiť; ploché karty aj plochá farebná pyramída pôsobili lacno. Vybral kameň z dvoch návrhov (kameň, sklo).

**Dotknuté súbory**: `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pozície spojníc (`x`, `y` v `LEVELS`) sú viazané na tento obrázok; pri výmene obrázka ich treba prepočítať.

## 2026-11-21 – Domovská stránka: fotografie pilierov Marketing a Automatizácie bez lekárov

**Čo sa zmenilo**: Karty pilierov (`ServicesCards`): Healthcare marketing – aplikácie sociálnych sietí v telefóne (Unsplash photo-1611926653458-09294b3142bf), Automatizácie a AI – notebook a telefón s online kalendárom termínov (photo-1790976158663-ccc651ef9805). Karta Automatizácie v úvode – recepcia s počítačom (photo-1555529941-66b8c99c4593). Licencia Unsplash.

**Prečo**: Viktor, 21. 11. 2026: lekári nemajú byť na každej fotke; fotky majú zodpovedať téme.

**Dotknuté súbory**: `src/components/ServicesCards.tsx`, `src/app/(marketing)/HomeContent.tsx`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pri témach marketingu a automatizácie voliť predmety a nástroje, nie lekárov, a striedať motívy (nie dvakrát notebook vedľa seba).

## 2026-11-21 – Domovská stránka: reálne fotografie v kartách štyroch oblastí a lekárka v strede

**Čo sa zmenilo**: Štyri karty okolo stredu v úvode domovskej stránky majú v pozadí jemnú reálnu fotografiu z Unsplash (licencia Unsplash) pod bielym prechodom: Business partner – kľúče pri dverách (photo-1733244766159-f58f4184fd38), Healthcare marketing – telefón s aplikáciou (photo-1663661759279-5edbf3d58e0c), Automatizácie a AI – lekári s tabletom (photo-1758691463203-cce9d415b2b5), Správa a ochrana majetku – stĺpčeky mincí (photo-1534951009808-766178b47a4f). V strede je namiesto ikony fonendoskopu okrúhla fotografia lekárky (photo-1758691462651-611d730c5272) so štítkom „Vy a vaša prax“. Karta piliera Business partner nižšie (`ServicesCards`) má namiesto AI pôdorysu reálnu fotografiu kľúčov (photo-1741156386380-0236c72eb6f9). Súbory v `public/images/hero-karty/`.

**Prečo**: Viktor chcel do kariet jemné reálne fotografie (nie AI), fotku s väzbou na tému pri marketingu a výraznejší stred namiesto podpriemernej ikony.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `src/components/ServicesCards.tsx`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: biely prechod v kartách drží kontrast textu; pri výmene fotky meniť aj názov súboru (vyrovnávacia pamäť obrázkov).

## 2026-11-21 – Ordinačný index: prémiový abstraktný úvod, reálne fotografie v príbehoch, výraznejšie ikony

**Čo sa zmenilo**: Úvod `/ordinacny-index` je tmavý blok s abstraktnou grafikou cez celú plochu: dvanásť sklenených panelov spojených svetelnou líniou (12 oblastí, jeden celok; `public/images/ordinacny-index/uvod-absB.webp`, generované Figma AI). Vľavo logo Ordinačného indexu (negatív), nadpis, tlačidlo a tri čísla (12 oblastí, 1 mapa, 1× ročne aktualizácia). Namiesto `PageHero` vlastný úvod. Príbehy z praxe majú reálne fotografie z Unsplash (licencia Unsplash): čakáreň photo-1762625570087-6d98fca29531, kľúče photo-1733244766159-f58f4184fd38, tablet photo-1557825835-70d97c4aa567, kalkulačka a eurá photo-1730789701634-5386e7271462 (`pribeh-1..4-v2.webp`). Ikony v sekciách „Kto čo rieši“ a „Ochrana údajov“ sú väčšie, tmavé s tyrkysovou ikonou.

**Prečo**: Viktor chcel na tejto stránke top vizuál v abstraktnom prémiovom štýle (vybral variant B zo dvoch návrhov) a reálne fotografie namiesto AI.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/Content.tsx`, `Stories.tsx`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: grafika je abstraktná, nesmie sa čítať ako graf výsledkov (pri Ordinačnom indexe sa nezverejňujú skóre ani škály); k panelom nepridávať čísla ani osi.

## 2026-11-21 – Domovská stránka: fotografia pri pilieri Automatizácie a AI

**Čo sa zmenilo**: Karta piliera Automatizácie a AI má namiesto fotografie čakárne fotografiu lekárov pracujúcich s tabletom (Unsplash photo-1758691463203-cce9d415b2b5, licencia Unsplash), `public/images/proces/pilier-automatizacie.webp`.

**Prečo**: Viktor, 21. 11. 2026: čakáreň s témou automatizácie neladila.

**Dotknuté súbory**: `src/components/ServicesCards.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: fotografia čakárne ostáva na Akvizícii a v karte Noví pacienti na Pre ambulancie.

## 2026-11-21 – Výmena fotografií v procese spolupráce, pri lojalite a pri ochrane majetku

**Čo sa zmenilo**: Domovská stránka, sekcia „Ako spolupracujeme“: krok 01 má fotografiu rozhovoru dvoch žien pri stole (Unsplash photo-1551836022-4c4c79ecde51), krok 04 podpis dokumentov (photo-1562564055-71e051d33c19). Pre ambulancie, karta Lojalita kmeňa: podanie rúk (photo-1672380135241-c024f7fbfa13). Pri Správe a ochrane majetku (domovská stránka) a Zabezpečení rodiny (Pre lekárov) je namiesto amerického domu s garážou rodina na prechádzke v prírode (photo-1542037104857-ffbb0b9155fb). Licencia Unsplash.

**Prečo**: Viktor, 21. 11. 2026: fotografie mali lepšie zodpovedať slovenskému publiku; dom s garážou nebol vhodný.

**Dotknuté súbory**: `HomeContent.tsx`, `ServicesCards.tsx`, `pre-koho/pre-ambulancie/Content.tsx`, `pre-koho/pre-lekarov/Content.tsx`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pri výbere fotografií s ľuďmi voliť ľudí zodpovedajúcich slovenskému publiku (pravidlo zo 14. 10. 2026).

## 2026-11-21 – Domovská stránka: tmavý úvod s mapou štyroch oblastí, fotografie pri pilieroch a procese

**Čo sa zmenilo**: Úvod domovskej stránky je tmavý blok (ako na servisných stránkach) so schváleným nadpisom „Vy liečite. O prax, pacientov a všetko ostatné sa postaráme my.“ a grafikou: v strede „Vy a vaša prax“, okolo štyri oblasti (Business partner, Healthcare marketing, Automatizácie a AI, Správa a ochrana majetku) ako klikateľné karty. Koláž s fotografiami lekárov (`HeroCollage`) sa už nepoužíva. Karty štyroch pilierov (`ServicesCards`) majú fotografiu. Sekcia „Ako spolupracujeme“ má namiesto tmavých AI fotografií svetlé karty s reálnymi fotografiami z Unsplash (licencia Unsplash): photo-1758519288557-9a9dee0a7f58, photo-1576091160550-2173dba999ef, photo-1758520144424-2e04f4ad7f60, photo-1758519288905-38b7b00c1023 (`public/images/proces/*.webp`).

**Prečo**: Viktor chce domovskú stránku v rovnakom vizuálnom štýle ako ostatné prerobené stránky, bez fotografií pôsobiacich ako AI a bez lekárov na každom obrázku.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `src/components/ServicesCards.tsx`, `public/images/proces/*.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: `HeroCollage.tsx`, `GlowCard` na domovskej stránke a staré PNG v `public/images/proces/` ostali v repozitári nepoužité (nemazali sme bez súhlasu). Na stránke sú tmavé bloky úvod, výber v Ceste lekára, Ordinačný index a pás MyMedical.

## 2026-11-21 – Reálne fotografie z fotobanky namiesto AI fotografií s ľuďmi a dvoch na Pre lekárov

**Čo sa zmenilo**: Fotografie, ktoré pôsobili umelo (najmä s ľuďmi), sú nahradené fotografiami z Unsplash (licencia Unsplash – bezplatné komerčné použitie): Pre lekárov – rodinný dom (photo-1494526585095-c41746248156), zimná chata v lese (photo-1613525041465-88225ec0122a), lekárka pri učení (photo-1514369118554-e20d93546b30); Sociálne siete – tím lekárov (photo-1516841273335-e39b37888115), telefón a káva (photo-1682988492857-15009b50c4c4), lekárka pri notebooku (photo-1758691462848-31a39258dbd8), telefón na statíve (photo-1683744319869-6a18d5966787); E-mail marketing – žena s telefónom na pohovke (photo-1582142582231-bf8e5e15ce46); Akvizícia – žena s telefónom v kaviarni (photo-1790749871520-25b238a7ce94), čakáreň ambulancie (photo-1629909614456-6b1c5c94cecc, aj na Pre ambulancie); Affiliate – lekárka podáva ruku (photo-1686771416282-3888ddaf249b); Pre ambulancie – podanie rúk (photo-1521791136064-7986c2920216). Súbory majú príponu `-v2`/`-v3`, aby sa neukázala stará verzia z vyrovnávacej pamäte.

**Prečo**: Viktor, 21. 11. 2026: AI fotografie pôsobia umelo, chce reálne fotky z fotobanky.

**Dotknuté súbory**: `SocialMockups.tsx`, `Content.tsx` stránok pre-lekarov, pre-ambulancie, email-marketing, akvizicia, affiliate, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: AI fotografie predmetov (stôl, zápisník, rastlinka) ostali; staré súbory nie sú zmazané.

## 2026-11-21 – Bez zmienky o ilustračných obrázkoch na celom webe; zimná krajina pri Dôchodku a rente

**Čo sa zmenilo**: Z celého webu sú odstránené poznámky „ilustračné“ (Sociálne siete, AI, E-mail marketing, Databáza pacientov, Akvizícia, Affiliate, Pre ambulancie, Ordinačný index). Z obrázka „Všetko v jednom“ na stránke Ordevia je odstránený text „Ilustračné fotografie“ (nový súbor `ordevia-vsetko-v-jednom-v2.webp`). Kde poznámka chránila pred zavádzaním, ostal význam bez slova „ilustračný“: „Ukážka CRM na ukážkovej klinike“, „Príklad (fiktívna situácia)“ pri finančných príkladoch, pri schéme majetku veta o individuálnom návrhu. Na stránke Pre lekárov je pri Dôchodku a rente zimná horská krajina (`renta-zima.webp`).

**Prečo**: Viktor, 21. 11. 2026: zmienky o ilustračných obrázkoch na web nepatria.

**Dotknuté súbory**: `Content.tsx` dotknutých stránok, `ordinacny-index/Stories.tsx`, `sprava-a-ochrana-majetku/Sections.tsx`, `OrdeviaShowcase.tsx`, `SocialMockups.tsx`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: nové stránky nepridávať poznámku „ilustračné“. Finančné príklady naďalej označovať ako fiktívne (pravidlá NBS).

## 2026-11-21 – Pre lekárov a Pre ambulancie: nový štýl s fotografiami; Akvizícia – nový obrázok pri Meta reklamách

**Čo sa zmenilo**: `/pre-koho/pre-lekarov` má tmavý úvod s grafikou „Cesta lekára“ (rezidentúra → atestácia → vlastná prax → dôchodok), tri cieľové skupiny a štyri témy kariéry ako karty s fotografiami (`public/images/pre-lekarov/`) a blok MyMedical s ikonou; FINANCE_DISCLOSURE ostáva. `/pre-koho/pre-ambulancie` má tmavý úvod s existujúcou fotografiou ambulancie a štítkami, sekciu „Čo preberáme“ s ikonovými kartami a štyri výhody s fotografiami (`public/images/pre-ambulancie/`, karta Noví pacienti používa fotografiu z Akvizície). Zmiernené: „zabezpečíme plynulý prísun pacientov“ → „pomáhame naplniť kapacity“, „lokálny líder“ → „známe a dôveryhodné meno vo vašom okolí“. Na Akvizícii je pri Meta reklamách namiesto námestia fotografia ženy s telefónom v kaviarni (obrazovka nie je vidieť). Komponent `SegmentBanner` sa na týchto dvoch stránkach už nepoužíva.

**Prečo**: Vstupné stránky pre klientov v rovnakom štýle ako servisné stránky (Viktor, 21. 11. 2026).

**Dotknuté súbory**: `Content.tsx` stránok `pre-koho/pre-lekarov`, `pre-koho/pre-ambulancie`, `sluzby/akvizicia-a-vykonnostny-marketing`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: fotografie v kartách sú vygenerované a ilustračné. `segmenty/lekar.webp` ostal v repozitári nepoužitý.

## 2026-11-21 – Affiliate spolupráca: nový štýl s fotografiami; Akvizícia zameraná na nových pacientov

**Čo sa zmenilo**: `/sluzby/affiliate-spolupraca` má tmavý úvod s fotografiou a kartou „Tri strany spolupráce“ (Ambulancia → Mediconect → Overený partner, len so súhlasom, bez zdravotných údajov), tri typy partnerov ako karty s fotografiami (`public/images/affiliate/`) a kroky spolupráce s ikonami. Texty a pravidlá (bez sľubov výnosu, súhlas pacienta) ostali. Na `/sluzby/akvizicia-a-vykonnostny-marketing` je ukážka reklamy prepísaná na získavanie nových pacientov („Prijímame nových pacientov – objednajte sa online“) namiesto preventívnej prehliadky; texty kanálov hovoria o nových pacientoch a raste kmeňa.

**Prečo**: Rovnaký štýl ako ostatné servisné stránky. Viktor: akvizícia je o nových klientoch a náraste kmeňa, nie o preventívkach.

**Dotknuté súbory**: `Content.tsx` stránok `affiliate-spolupraca` a `akvizicia-a-vykonnostny-marketing`, `public/images/affiliate/*.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Affiliate stránka stále nezobrazuje FINANCE_DISCLOSURE (bez finančného sprostredkovania, rozhodnutie 12. 11. 2026). Fotografie sú vygenerované a ilustračné.

## 2026-11-21 – Akvizícia a výkonnostný marketing: nový štýl s fotografiami; Databáza pacientov bez grafu na tablete

**Čo sa zmenilo**: `/sluzby/akvizicia-a-vykonnostny-marketing` má tmavý úvod s fotografiou vstupu do ambulancie a ukážkou reklamy vo vyhľadávaní so skutočným textom, štyri kanály (Google Ads, Meta Ads, získavanie kontaktov, analýza a meranie) ako karty s fotografiami a sekciu „Ako pracujeme“ s ikonovými kartami. Fotografie sú v `public/images/akvizicia/`. Zmiernené tvrdenia: „presne vieme, koľko stojí pacient“ → „meriame cenu za nového pacienta“; Meta Ads bez „estetických zákrokov“ a „demografických skupín“. Doplnené: „Do reklamných systémov neposielame zdravotné údaje“. Na stránke Databáza pacientov je v kroku Meranie a rast namiesto tabletu s ilustračným grafom fotografia bez obrazovky (`meranie-v2.webp`).

**Prečo**: Rovnaký štýl ako ostatné servisné stránky, žiadne vymyslené obrazovky (Viktor, 21. 11. 2026).

**Dotknuté súbory**: `Content.tsx` stránok `akvizicia-a-vykonnostny-marketing` a `databaza-pacientov-a-jej-aktivacia`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: v ukážke reklamy nepoužívať skutočnú doménu ani názov kliniky. Fotografie sú vygenerované a ilustračné.

## 2026-11-21 – E-mail marketing a Databáza pacientov: preč falošné obrazovky, skutočná ukážka e-mailu

**Čo sa zmenilo**: Fotografie s vymyslenými obrazovkami (sivé pásiky na telefóne, notebooku a tablete) sú nahradené fotografiami bez viditeľnej obrazovky: `email-marketing/uvod-v2.webp`, `databaza-pacientov/uvod-v2.webp`, `databaza-pacientov/komunikacia-v2.webp`. V úvode E-mail marketingu je vedľa fotografie ukážka e-mailu so skutočným textom (pripomienka preventívnej prehliadky, tlačidlo Vybrať termín). Na mobile je e-mail pod fotografiou a štítok „+42 %“ sa nezobrazuje (je hneď nižšie v kartách s číslami).

**Prečo**: Viktor označil zástupné obrazovky za falošné. Súbory majú nové názvy, aby sa nezobrazila stará verzia z vyrovnávacej pamäte obrázkov.

**Dotknuté súbory**: `Content.tsx` stránok `email-marketing-a-praca-s-datami` a `databaza-pacientov-a-jej-aktivacia`, nové obrázky, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pri generovaní fotografií zadávať „bez viditeľnej obrazovky“; ukážky obsahu robiť v HTML so skutočným textom. Staré súbory `uvod.webp` a `komunikacia.webp` boli premenované, nie zmazané.

## 2026-11-21 – E-mail marketing a práca s dátami: nový štýl s fotografiami

**Čo sa zmenilo**: `/sluzby/email-marketing-a-praca-s-datami` má tmavý úvod s fotografiou a štítkami s číslami z prípadovej štúdie (99 % doručených, 71 % otvorených, +42 % rezervácií), veľké karty s číslami, štyri prínosy e-mailu ako karty s fotografiami a sekciu „Digitálna sestra“ s ikonovými kartami. Fotografie sú v `public/images/email-marketing/`. Odstránené: oslovovanie skupín podľa zdravotného stavu („ženy po pôrode“), „zlepšuje adherenciu k liečbe“, „inštrukcie k liečbe“ a neodmerané „5 minút namiesto 3 dní telefonovania“; prázdna karta s ikonou obálky.

**Prečo**: Rovnaký vizuálny štýl ako ostatné servisné stránky. Segmentácia podľa zdravotného stavu je v rozpore s pravidlom, že do marketingu nejdú zdravotné údaje; čísla bez merania na web nepatria.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/email-marketing-a-praca-s-datami/Content.tsx`, `public/images/email-marketing/*.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: čísla musia ostať zhodné s `CaseStudyChart.tsx` (98,52 % a 70,89 % zaokrúhlené). Fotografie sú vygenerované (Figma AI) a ilustračné.

## 2026-11-21 – Databáza pacientov a jej aktivácia: nový štýl s fotografiami

**Čo sa zmenilo**: `/sluzby/databaza-pacientov-a-jej-aktivacia` má tmavý úvod s fotografiou recepcie a plávajúcimi prvkami s číslami zo skutočnej prípadovej štúdie (1 618 odoslaných e-mailov, +42 % rezervácií, len so súhlasom). Štyri kroky aktivácie sú karty s fotografiou, ikonou a číslom kroku. Fotografie sú v `public/images/databaza-pacientov/`. Odstránené je neoverené tvrdenie „aktivácia stojí 7x menej než akvizícia“ a prázdna karta s ikonou databázy.

**Prečo**: Rovnaký vizuálny štýl ako CRM, AI a Sociálne siete; Viktor chce obrázky namiesto prázdnych plôch. Čísla bez zdroja na web nepatria.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/databaza-pacientov-a-jej-aktivacia/Content.tsx`, `public/images/databaza-pacientov/*.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: čísla v úvode musia ostať zhodné s `CaseStudyChart.tsx` a článkom `strategicka-reaktivacia-pacientskej-databazy.mdx`. Fotografie sú vygenerované (Figma AI) a ilustračné.

## 2026-11-21 – Sociálne siete: fotografie v ukážkach príspevkov

**Čo sa zmenilo**: Ukážky príspevkov na `/sluzby/socialne-siete-pre-lekarov-a-kliniky` majú namiesto jednofarebných štvorcov fotografie: šesť dlaždíc Instagramu (tím, tip týždňa, prevencia, za scénou, otázky, postup), náhľad YouTube videa, TikTok video a obrázok vo Facebook príspevku. Fotografie sú v `public/images/socialne-siete/` (WebP, 15–77 kB). V malej mriežke v úvode sú dlaždice bez popiskov, aby sa neorezávali.

**Prečo**: Viktor chcel do štvorcov obrázky namiesto prázdnych farebných plôch.

**Dotknuté súbory**: `src/components/SocialMockups.tsx`, `src/app/(marketing)/sluzby/socialne-siete-pre-lekarov-a-kliniky/Content.tsx`, `public/images/socialne-siete/*.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: fotografie sú vygenerované (Figma AI), ľudia na nich sú ilustrační, nie skutočný tím ani pacienti. Stránka to uvádza poznámkou „Ukážky príspevkov sú ilustračné“. Väčšina dlaždíc zobrazuje predmety, nie lekárov (pravidlo z 14. 10. 2026).

## 2026-11-21 – Odstránené zástupné obrázky (sivé pásiky, prázdne štvorce) na stránkach Sociálne siete, CRM a AI

**Čo sa zmenilo**: Na stránke Sociálne siete sú namiesto sivých pásikov, prázdnych farebných štvorcov a samotných tlačidiel Play skutočné ukážky príspevkov s textom (Facebook príspevok, mriežka Instagramu s témami, YouTube náhľad s názvom, TikTok karta) v novom komponente `src/components/SocialMockups.tsx`. Na stránkach CRM a automatizácie a Umelá inteligencia sú zástupné pásiky v ukážke e-mailu, odpovedi asistenta a pokynov nahradené skutočným textom; stĺpcový graf bez údajov je nahradený príkladmi tém s poznámkou „Príklady tém, nie skutočné údaje“.

**Prečo**: Viktor označil prázdne zástupné prvky za fejkové a lacné. Ukážka má mať reálny obsah.

**Dotknuté súbory**: `src/components/SocialMockups.tsx`, `Content.tsx` stránok `socialne-siete-pre-lekarov-a-kliniky`, `crm-a-automatizacie`, `umela-inteligencia-pre-ambulanciu`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: texty v ukážkach sú všeobecné edukačné témy, nie tvrdenia o konkrétnej ambulancii; pri nových ukážkach nepoužívať sivé zástupné pásiky ani vymyslené čísla.

## 2026-11-21 – Sociálne siete pre lekárov a kliniky: nový štýl, odstránené neoverené čísla

**Čo sa zmenilo**: `/sluzby/socialne-siete-pre-lekarov-a-kliniky` má rovnaký štýl ako CRM a AI stránka: tmavý úvod s ukážkou príspevkov (Facebook, Instagram, YouTube), karty prínosov s veľkými ikonami a asymetrickú mriežku štyroch kanálov s grafikou. Odstránené sú dve čísla bez zdroja („71 % pacientov verí online referenciám“, „52 % spotrebiteľov“) a formulácia „eliminujeme negatívne referencie“ (nahradená postupom, ako vecne reagovať na kritiku).

**Prečo**: Viktor chce výraznú grafiku a decentný business štýl. Čísla bez zdroja a sľub eliminácie negatívnych referencií na web nepatria (CLAUDE.md: čísla bez merania nie).

**Dotknuté súbory**: `src/app/(marketing)/sluzby/socialne-siete-pre-lekarov-a-kliniky/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: ak chceš na stránke štatistiky, treba dodať zdroj a rok.

**Pozor na**: tvrdenie „každý príspevok vopred schvaľujete vy“ je návrh pracovného postupu; potvrď, že to tak naozaj funguje. Ukážky príspevkov sú ilustračné. Na stránke je tmavý úvod a tmavý blok Ordinačný index (spolu dva, limit je dva).

## 2026-11-21 – Umelá inteligencia pre ambulanciu: nový štýl (tmavý úvod, mriežka s grafikou)

**Čo sa zmenilo**: `/sluzby/umela-inteligencia-pre-ambulanciu` má rovnaký štýl ako CRM stránka: tmavý úvodný blok (`mc-dark`) s ukážkou konverzácie a plávajúcimi prvkami a asymetrickú mriežku štyroch využitií AI s vlastnou grafikou, vykreslenú ako HTML. Obrázok `ai-styri-miesta.webp` sa už nepoužíva (zostáva v repozitári).

**Prečo**: Viktor chce decentný business štýl s výraznou grafikou a účelnými ikonami; predchádzajúca verzia bola sterilná.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/umela-inteligencia-pre-ambulanciu/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: ukážka konverzácie je ilustračná; AI asistent je služba na mieru, nie nasadená funkcia Ordevie. Na stránke je jeden tmavý blok (limit dva).

## 2026-11-21 – CRM a automatizácie: výraznejší vizuál (tmavý úvod, mriežka funkcií s grafikou)

**Čo sa zmenilo**: `/sluzby/crm-a-automatizacie` má tmavý úvodný blok (`mc-dark`) s veľkým nadpisom, skutočnými obrazovkami Ordevie a plávajúcimi prvkami (Pripomienka odoslaná, Termín potvrdený, Žiadosť o recenziu). Štyri funkcie sú v asymetrickej mriežke s vlastnou grafikou (ukážka e-mailu, súhlas, kanály, výrez prehľadu dňa), vykreslené ako HTML, nie ako obrázok. Namiesto spoločného `PageHero` je na tejto stránke vlastný úvod.

**Prečo**: Viktor označil predchádzajúcu verziu (biele karty a schémy) za sterilnú. Chce decentný business štýl, ale s atraktívnou grafikou a účelnými ikonami, bez kopy fotografií.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/crm-a-automatizacie/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: obrázok `crm-styri-veci-recepcia.webp` zostáva v repozitári nepoužitý (nemazali sme ho bez súhlasu). Plávajúce prvky sú ilustračné. Na stránke je jeden tmavý blok, limit sú dva (globals.css, `.mc-dark`).

## 2026-11-20 – Umelá inteligencia pre ambulanciu: vizuálna úprava (druhá stránka po pilote)

**Čo sa zmenilo**: Na `/sluzby/umela-inteligencia-pre-ambulanciu` je v úvode namiesto prázdnej karty s ikonou ukážka konverzácie asistenta s pacientom (text zostáva v HTML) a namiesto štyroch ikonových dlaždíc infografika `ai-styri-miesta.webp` (asistent pre pacientov, podpora tímu, anonymná analýza, vzdelávací obsah). Odstránili sme neodmerané číslo „80 % bežných otázok“ (nahradené „časté otázky bez čakania“) a „základnú triáž“ (rozhodnutie o zdravotnom stave patrí lekárovi).

**Prečo**: Stránka bola takmer len text. Rovnaký vzor ako pilot na CRM a automatizáciách: hero s ukážkou, grafická schéma, minimum ikonových dlaždíc. Čísla bez merania a zdravotnícke tvrdenia na web nepatria (CLAUDE.md).

**Dotknuté súbory**: `src/app/(marketing)/sluzby/umela-inteligencia-pre-ambulanciu/Content.tsx`, `public/images/ordevia/ai-styri-miesta.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: AI asistent je služba Mediconectu na mieru, nie nasadená funkcia Ordevie (v ORDEVIA.md nie je). Ukážky v obrázku sú ilustračné a obrázok má podrobný `alt`.

## 2026-11-20 – CRM a automatizácie: vizuálny pilot (reálne obrazovky Ordevie a infografika)

**Čo sa zmenilo**: Na `/sluzby/crm-a-automatizacie` je v úvode namiesto prázdnej karty s ikonou trojica skutočných obrazoviek CRM Ordevia (komponent `OrdeviaCrmPhones`) a namiesto štyroch ikonových dlaždíc infografika `crm-styri-veci-recepcia.webp` (segmentácia so súhlasom, automatické pripomienky, workflow kanálov, prehľad dňa). V texte krokov sú opravené dve tvrdenia: pripomienka je len e-mailová (SMS sa v produkcii nepoužíva, ORDEVIA.md bod 5) a pacienti sa oslovujú podľa súhlasu, nie podľa diagnózy (Ordevia diagnózy neukladá).

**Prečo**: Stránka bola takmer len text (311 slov, 9 rovnakých ikon). Je to pilot vzoru pre ostatné servisné stránky: hero s produktom, grafická schéma, minimum ikonových dlaždíc.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/crm-a-automatizacie/Content.tsx`, `public/images/ordevia/crm-styri-veci-recepcia.webp`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: obrazovky aj ukážky v infografike sú ilustračné (fiktívna klinika), čo je v texte uvedené. Obrázok má text vo vnútri, preto podrobný `alt`.

## 2026-11-20 – Ordevia: prehľad súvislostí funkcií pod úvodným obrázkom

**Čo sa zmenilo**: Pod úvodným obrázkom na `/sluzby/webova-aplikacia-ordevia` pribudol obrázok `public/images/ordevia/ordevia-suvislosti-funkcii.webp` (1920 × 1130): ako spolu súvisia funkcie (získanie pacienta, prevádzka ambulancie, návrat a rast) a štyri prínosy.

**Prečo**: Viktor chcel grafický prehľad vzťahov funkcií CRM a toho, čo prinášajú používateľovi.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, nový obrázok, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: prínosy sú formulované bez čísel a bez sľubov výsledkov; obrázok má text vo vnútri, preto podrobný `alt`.

## 2026-11-20 – Ordevia: úvodný obrázok „Všetko v jednom“ (namiesto monitora)

**Čo sa zmenilo**: Na stránke Ordevia (`/sluzby/webova-aplikacia-ordevia`) je v úvode namiesto obrázka s monitorom nový obrázok `public/images/ordevia/ordevia-vsetko-v-jednom.webp` (1920 × 1386, brand Mediconect, svetlý redizajn). Ukazuje Pacienta, Lekára a tím a Majiteľa a pod nimi 18 funkcií Ordevie (Conect aj CRM), pás „Edukácia pacienta“ a pás „Prepojenie s 3 stranami“ (ambulancia → Mediconect → overený partner). Fotografie troch ľudí sú vygenerované, preto je v rohu „Ilustračné fotografie“.

**Prečo**: Viktor chcel v úvode jasné posolstvo „všetko v jednom“ s funkciami a vzťahmi medzi pacientom, lekárom a majiteľom namiesto ilustrácie monitora.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `public/images/ordevia/ordevia-vsetko-v-jednom.webp`, `ORDEVIA.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič. Starý súbor `crm-ilustracia-ambulancia.jpg` zostáva v repozitári (nemazal som ho bez súhlasu).

**Pozor na**: (1) Moduly Emailing, Sociálne siete, Správa webu a Nábor sú v kóde Ordevie (`moduly.ts`: KAMPANE, SOCIAL, WEB, NABOR), v obrázku sú ako funkcie CRM; zapnuté sú podľa klienta. (2) Pás „Prepojenie s 3 stranami“ popisuje affiliate spoluprácu Mediconectu (stránka `/sluzby/affiliate-spolupraca`), nie funkciu Ordevie; ORDEVIA.md bod 5 partnerskú sieť ako funkciu zakazuje. (3) „Edukácia pacienta“ je len pokyny pred vyšetrením (overené), nie samostatný edukačný obsah. (4) Obrázok má text vo vnútri, preto má podrobný `alt`.

## 2026-11-20 – Titul Viktora: CEO, Mediconect (namiesto SEO Mediconect)

**Čo sa zmenilo**: Pod menom PhDr. Víťazoslava Struhára je na celom webe „CEO, Mediconect": karta autora a schéma autora pod článkami (`content/authors.ts`), kontaktné okno, stránka Ďakujeme, Správa a ochrana majetku (druhý riadok MyLife ostáva) a popisok fotky v článku o SSVPL.

**Prečo**: Viktor 20. 11. 2026 potvrdil „CEO". Predchádzajúci zápis „SEO Mediconect" (commit 67ba401) vznikol z doslovne prevzatého preklepu.

**Dotknuté súbory**: `content/authors.ts`, `src/components/ContactModal.tsx`, `src/app/dakujeme/Content.tsx`, `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`, `content/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie.mdx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: zjednotiť titul aj na LinkedIne, v podpise e-mailu a v profile firmy na Googli, ak tam je iný.

**Pozor na**: „SEO" a „CEO" sa v správach ľahko zamenia – pri funkcii vždy použiť „CEO".

## 2026-11-20 – Blog recenzie: obrázok na zdieľanie s nadpisom

**Čo sa zmenilo**: `public/images/blog/recenzie-ambulancie/cover-og.jpg` (1200 × 630) má teraz vľavo logo Mediconectu a nadpis „Recenzie ambulancie: áno, či nie?", vpravo telefón so žiadosťou o hodnotenie. Titulná fotka článku (`cover.webp`) sa nemenila.

**Prečo**: Článok pôjde aj na LinkedIn; náhľad odkazu s nadpisom v obrázku je v časovej osi čitateľnejší. Pre samostatný obrázkový príspevok na LinkedIn vznikla aj verzia 1080 × 1350 (mimo repozitára, odovzdaná Viktorovi).

**Dotknuté súbory**: `public/images/blog/recenzie-ambulancie/cover-og.jpg`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: po zverejnení obnoviť náhľad v LinkedIn Post Inspector a vo Facebook Sharing Debugger, ak by sa odkaz zdieľal skôr.

**Pozor na**: LinkedIn a Facebook si náhľad ukladajú; ak sa odkaz zdieľa pred zverejnením článku, zobrazí sa chyba alebo starý obrázok, kým sa náhľad neobnoví.

## 2026-11-20 – Blog: v článku o recenziách „nastavíme vám" a výrazný odkaz na Ordeviu

**Čo sa zmenilo**: Časť „4. Ako to robí CRM Ordevia" je napísaná z pohľadu Mediconectu („nastavíme vám", „pripravíme s vami", „na tri pravidlá dbáme za vás"). Pod zoznamom je nový blok `<OrdeviaCta>` – tmavá karta so symbolom Ordevie, nadpisom a dvomi tlačidlami: „Pozrieť CRM Ordevia" (stránka produktu) a „Vyžiadať prístup do ukážky" (`ORDEVIA.demoUrl`). Záverečný tip odkazuje najprv na Ordeviu, potom na CRM a automatizácie.

**Prečo**: Viktor chcel, aby lekár vedel, že sa o nastavenie postaráme my, a aby bol odkaz na Ordeviu v článku výraznejší.

**Dotknuté súbory**: `content/blog/recenzie-ambulancie.mdx`, `src/components/blog/MdxComponents.tsx` (komponent `OrdeviaCta`), `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: tlačidlá v karte majú farbu textu nastavenú priamo (`style`), lebo štýly odkazov v článku ju inak prepíšu na tmavú a text tlačidla nevidno. `OrdeviaCta` sa dá použiť aj v ďalších článkoch; text v nej musí platiť pre nasadenú verziu Ordevie (`ORDEVIA.md`).

## 2026-11-20 – Blog: autor článku „Kde dnes pacienti hľadajú lekára?" zmenený na Viktora

**Čo sa zmenilo**: V `content/blog/kde-dnes-pacienti-hladaju-lekara.mdx` je autor `viktor-struhar` namiesto `tomas-kuchta`.

**Prečo**: Rozhodnutie Viktora 20. 11. 2026.

**Dotknuté súbory**: `content/blog/kde-dnes-pacienti-hladaju-lekara.mdx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: autor sa premieta aj do štruktúrovaných dát článku (`author` v schéme) a do karty autora pod článkom – zmena v hlavičke stačí.

## 2026-11-20 – Blog: článok „Recenzie ambulancie: áno, či nie?"

**Čo sa zmenilo**: Nový článok `content/blog/recenzie-ambulancie.mdx` (autor Viktor Struhár, kategória Web a SEO, formát otázka, CTA Ordinačného indexu vo variante `marketing`). Téma: prečo pacienti recenzie nepíšu, strach z negatívnej recenzie (prepočet 4,3 vs. 4,9), správna chvíľa na žiadosť (e-mail v deň návštevy, nie pri pulte), ako žiadosť posiela CRM Ordevia, reputačný marketing, FAQ (3 otázky). Tri vlastné grafiky v značkových farbách (bez osôb a bez loga Google): titulná (telefón so žiadosťou o hodnotenie), porovnanie priemerov, časová os. Titulná má JPG 1200 × 630 pre zdieľanie.

**Prečo**: Viktor chcel tému recenzií podať ako príležitosť a prepojiť ju s CRM, ktoré pacientovi pošle žiadosť o recenziu krátko po ošetrení.

**Tvrdenia o Ordevii (overené v repozitári Ordevia 20. 11. 2026)**: workflow „Žiadosť o recenziu" so spúšťačom po vybavení termínu (`ordevia-app/src/lib/email-workflow.ts`, `AFTER_COMPLETED`), čas odoslania, predmet a text nastavuje klinika v Nastaveniach → Komunikácia (`nastavenia/komunikacia/KomunikaciaClient.tsx`), rozsah podľa služieb (`RozsahSluzieb`). Hotové tlačidlo `{{odkaz_recenzia}}` dnes vedie na formulár recenzie na webe kliniky (`/recenzia/{token}`), nie na Google – článok preto hovorí, že odkaz na Google klinika vloží do textu e-mailu. Len e-mail, SMS sa nespomína (produkčne sa nepoužíva, pozri `ORDEVIA.md`).

**Dotknuté súbory**: `content/blog/recenzie-ambulancie.mdx`, `public/images/blog/recenzie-ambulancie/` (cover.webp, cover-og.jpg, priemer-hodnotenia.webp, kedy-poziadat-o-recenziu.webp), `ORDEVIA.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pravidlá Google zakazujú žiadať o recenzie len spokojných pacientov, odmeny za recenzie a nátlak v priestoroch podniku – text ani grafiky nesmú navádzať na päť hviezdičiek (preto sú hviezdičky v e-maile na titulnej grafike prázdne). Štatistiky BrightLocal sú z prieskumu v USA, v texte je to uvedené.

## 2026-11-20 – Ordevia: nový úvodný obrázok s čitateľným prehľadom

**Čo sa zmenilo**: Úvodný obrázok na `/sluzby/webova-aplikacia-ordevia` je monitor s prehľadom (počet pacientov, využitie termínov, čakacia doba, graf, koláč, tabuľka dnešných termínov). Rozlíšenie 1280 × 960, popis obrázka upravený.

**Prečo**: Viktor 20. 11. 2026 chcel obrázok s viditeľnými dátami na obrazovke podľa poslaného vzoru. Vzor obsahoval tabuľku diagnóz; tá je vynechaná, lebo Ordevia diagnózy neukladá a web nesmie tvrdiť opak.

**Dotknuté súbory**: `public/images/ordevia/crm-ilustracia-ambulancia.jpg`, `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: čísla a mená na obrazovke sú fiktívne; obrazovka nie je skutočné CRM.

## 2026-11-20 – Ordinačný index: obrázok príbehu 3 (v pôvodnej kompozícii)

**Čo sa zmenilo**: Obrázok `public/images/ordinacny-index/pribeh-3.webp` je nahradený novým obrázkom v pôvodnej kompozícii (monitor, klávesnica, pera, kvetináč) s čitateľnými fiktívnymi číslami na obrazovke.

**Prečo**: Viktor 20. 11. 2026 chcel pôvodnú koncepciu obrázka, ale s viditeľnými dátami na obrazovke. Pôvodný obrázok mal len neurčité bloky.

**Dotknuté súbory**: `public/images/ordinacny-index/pribeh-3.webp`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: čísla na obrazovke sú fiktívne a neodrážajú skutočné dáta klientov. Text v generovanom obrázku môže byť mierne nepresný.

## 2026-11-20 – Ordevia ilustrácia: nový obrázok z Figmy (v5)

**Čo sa zmenilo**: Ilustrácia na stránke `/sluzby/webova-aplikacia-ordevia` je nový obrázok vygenerovaný vo Figme (sestra pri monitore). Monitor je súčasťou scény, nie nalepená obrazovka. Obrazovka má len abstraktné placeholder bloky bez textu. Rozmery v kóde zodpovedajú novému obrázku (1536 × 864).

**Prečo**: Viktor 20. 11. 2026 opakovane napísal, že skladaná obrazovka vyskakuje z rámu a vyzerá prilepene. Schválil nový obrázok (volba „áno“).

**Dotknuté súbory**: `public/images/ordevia/crm-ilustracia-ambulancia.jpg`, `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx` (rozmery obrázka).

**Čo treba doplniť ručne**: nič.

**Pozor na**: obrazovka na obrázku nie je skutočné CRM. Ak by mal byť vidieť reálny dashboard, treba ho riešiť inak, nie skladaním.

## 2026-11-20 – Ordevia ilustrácia: obrazovka zarovnaná na sklo monitora (v4)

**Čo sa zmenilo**: Obrazovka je znovu prepočítaná podľa skutočných okrajov skla monitora na fotografii a pridaný je jemný odlesk, aby nevyzerala ako nalepená. Zvyšky kurzora a pomocnej ikony sú odstránené.

**Prečo**: Viktor 20. 11. 2026 napísal, že obrazovka stále vyskakuje z rámu a vyzerá prilepene.

**Dotknuté súbory**: `public/images/ordevia/crm-ilustracia-ambulancia.jpg`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: ak sa mení fotografia monitora, okraje skla treba merať znova; pevne nastavená geometria sa inak posunie.

## 2026-11-20 – Ordevia ilustrácia: obrazovka zmenšená do rámu monitora (v3)

**Čo sa zmenilo**: Obrazovka na monitore je o niekoľko pixelov menšia, aby neprečnievala cez sklo monitora. Odstránená červená pomocná ikona v pravom dolnom rohu snímky z dema.

**Prečo**: Viktor 20. 11. 2026 napísal, že obrazovka vyskakuje z rámu monitora.

**Dotknuté súbory**: `public/images/ordevia/crm-ilustracia-ambulancia.jpg`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pri ďalšej zmene obrázka kontrolovať okraje obrazovky na mobile aj v počítači.

## 2026-11-20 – Ordevia ilustrácia: demo obrazovka napasovaná na monitor (v2)

**Čo sa zmenilo**: Obrazovka na monitore v ilustrácii je nahradená ostrejšou snímkou z dema (1536 px) prepočítanou do perspektívy monitora. Odstránený kurzor myši a pomocná ikona v pravom dolnom rohu snímky.

**Prečo**: Viktor 20. 11. 2026 napísal, že predchádzajúca verzia vyzerá nalepene a text na monitore bol rozmazaný. Poslaná snímka mala len 795 × 537 px, preto sme použili väčší zdroj s rovnakým obsahom.

**Dotknuté súbory**: `public/images/ordevia/crm-ilustracia-ambulancia.jpg`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: zdroj snímky je demo účtu; ak sa demo zmení, obrázok sa nezmení sám.

## 2026-11-20 – Ordevia: nadpis, ilustrácia a karty CRM a Conect

**Čo sa zmenilo**: Hlavička stránky `/sluzby/webova-aplikacia-ordevia` má len nadpis „Ordevia – vaša inteligentná ambulancia“ (podnadpis a štítok sú odstránené). Pod ňou je ilustrácia zdravotnej sestry pri počítači s prehľadom CRM a pod ňou dve karty s ikonami: najskôr **Ordevia CRM** (pre vašu ambulanciu), potom **Ordevia Conect** (pre vašich pacientov). Blok „Čo je čo“ z 20. 11. 2026 bol nahradený týmito kartami.

**Prečo**: Viktor 20. 11. 2026 zadal jednoduchšiu hlavičku, obrázok a poradie kariet: najprv klinika (CRM), potom pacient (Conect).

**Dotknuté súbory**: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `public/images/ordevia/crm-ilustracia-ambulancia.jpg` (nový), `ORDEVIA.md` (sekcia 0).

**Čo treba doplniť ručne**: nič.

**Pozor na**: obrázok je ilustrácia s vymyslenými údajmi a popisok pod ním je odstránený na želanie Viktora (20. 11. 2026); pri ďalších ilustráciach s vymyslenými údajmi zvážiť upozornenie. Texty kariet sú len z položiek overených v `ORDEVIA.md`, sekcia 4.

## 2026-11-20 – Ordevia: oprava názvu „Conect“ a oddelenie Conect od CRM

**Čo sa zmenilo**: Všetky viditeľné texty o produkte sa píšu „Ordevia Conect“ (jedno n) namiesto „Ordevia Connect“ – na stránke produktu, v menu, v pätičke, v logu, v štruktúrovaných dátach (SEO) a v `llms.txt`. Na stránke `/sluzby/webova-aplikacia-ordevia` pribudol blok „Čo je čo“ hneď pod hlavičkou: Ordevia Conect je aplikácia pre pacienta, Ordevia CRM je pracovný systém pre tím kliniky.

**Prečo**: Viktor 20. 11. 2026 zadal opravu názvu („správne je Conect“) a jasné oddelenie produktu pre pacienta od systému pre kliniku. Pôvodná hlavička miešala oba produkty, čo návštevník nevedel rozlíšiť.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `faq.ts`, `src/components/OrdeviaLogo.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `OrdeviaShowcase.tsx`, `PartnerDiagram.tsx`, `src/lib/seo.ts`, `src/app/llms.txt/route.ts`, `ORDEVIA.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: názvy súborov a URL (napr. `connect-domov.png`, `connectDemoUrl`, `connect-demo.ordevia.sk`) sa nemenia, sú to adresy a kódové identifikátory. Právne znenia v repozitári Ordevia („v aplikácii Connect“) nie sú súčasťou tohto webu a zostávajú nezmenené.

## 2026-11-20 – Funkcia autora: „SEO Mediconect" namiesto „Director"

**Čo sa zmenilo**: Pod menom PhDr. Víťazoslava Struhára je na celom webe funkcia „SEO Mediconect" (dovtedy „Director"). Zmena platí na karte kontaktu, na stránke Ďakujeme, pod blogovými článkami (schéma autora), v popisku fotky z konferencie SSVPL a v sekcii Správa a ochrana majetku (dovtedy „Head of MyMedical · Managing director, MyLife Slovensko a.s.").

**Prečo**: Viktor 20. 11. 2026 zadal jednotnú funkciu na celom webe: „PhDr. Víťazoslav Struhár, SEO Mediconect".

**Dotknuté súbory**: `content/authors.ts`, `src/components/ContactModal.tsx`, `src/app/dakujeme/Content.tsx`, `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`, `content/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie.mdx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: na stránke Správa a ochrana majetku je pod menom aj druhý riadok „Managing director, MyLife Slovensko a.s." (finančná služba, pôvodne súčasť funkcie). Pri zmene funkcie Mediconect túto funkciu nemazať, lebo ju vyžaduje pôvodný text pre finančnú službu.

## 2026-11-17 – Konzultácia: prvá otázka „Čo dnes najviac riešite?" v tmavom prevedení s ikonami

**Čo sa zmenilo**: Na `/konzultacia` je prvá otázka formulára („Čo dnes najviac riešite?") v tmavom paneli s ikonami rovnakými ako na domovskej stránke (aktovka, graf, banka, stetoskop, otáznik). Výber funkcionalne ostáva rovnaký – radio tlačidlá, dopĺňajúce otázky a odoslanie sa nezmenili. Zvyšok formulára zostáva biely.

**Prečo**: Viktor 17. 11. 2026 upozornil, že na domovskej stránke a na konzultácii je tá istá otázka v dvoch rozdielnych vzhľadoch. Zjednotil som vzhľad prvej otázky, aby návštevník dostal rovnaký zážitok na oboch miestach. Biele polia pre kontakt a ďalšie otázky sú ponechané, aby ostali čitateľné.

**Dotknuté súbory**: `src/components/KonzultaciaFormular.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: radio tlačidlá sú skryté (`opacity: 0`), ale zostávajú v DOM a klávesnicou sa dajú ovládať; mapovanie ikon je podľa textu voľby (`IKONA_PRE_POTREBU`), takže pri zmene textu v `src/lib/konzultacia.ts` treba upraviť aj túto mapu.

## 2026-11-17 – Cesta lekára: voľba „Čo dnes najviac riešite?" s ikonami

**Čo sa zmenilo**: Nad prepínačom v sekcii „Cesta lekára" pribudla tmavá karta s otázkou „Čo dnes najviac riešite?" a piatimi voľbami, každá s ikonou (aktovka, graf, banka, stetoskop, otáznik). Kliknutie na voľbu prepne vetvu (majiteľ / zamestnanec), zvýrazní zodpovedajúci krok v časovej osi a posunie stránku k nej. Voľba „Niečo iné" otvorí kontaktný formulár. Zamestnanecká časová os podporuje zvýraznenie kroku rovnako ako majiteľská.

**Prečo**: Viktor chcel sekciu výraznejšiu s jasnou cestou pre návštevníka – aby si hneď našiel svoju situáciu a nemusel sa prehrabávať v dvoch vetvách. Podľa jeho podkladu je otázka s voľbami v tmavom prevedení a voľby majú ikony, aby sa texty nelepili.

**Mapovanie volieb**: Zakladám ambulanciu → majiteľ, Založenie ambulancie; Mám prax a chcem zlepšiť jej chod → majiteľ, Stabilná prevádzka; Riešim financie a ochranu majetku → zamestnanec, Budovanie majetku; Pracujem ako lekár a plánujem ďalší krok → zamestnanec, Špecialista.

**Dotknuté súbory**: `src/components/CestaLekara.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: voľby sú tmavé (`#0B2B3D` karta, `#041D2C` voľba), lebo webový token `text-white` je tmavý atrament – pre text v karte používať priamo `#FAFAF8`. Mapovanie volieb na kroky je rozhodnutie obchodu; pri zmene kroku v časovej osi upraviť aj `choose` v komponente.

## 2026-11-17 – Cesta lekára: ikony v časovej osi (obe vetvy)

**Čo sa zmenilo**: V sekcii „Cesta lekára" na domovskej stránke má každý krok ikonu z Higgsfield sady (stetoskop, aktovka, terč, vrstvy, banka, kľúč pre majiteľa; stetoskop, štít, ľudia, banka, presýpacie hodiny pre zamestnaného lekára). Číslo kroku je presunuté do pravého horného rohu. Obe vetvy (majiteľ aj zamestnanec) majú rovnaký štýl.

**Prečo**: Viktor 18. 11. 2026 chcel vizuálne lepšiu prezentáciu časovej osi s ikonografiou v oboch vetvách. Číslo v kruhu bolo jediný vizuálny prvok a ikona nesie význam kroku.

**Dotknuté súbory**: `src/components/CestaLekara.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: ikony sú na bielom štvorci (komponent `Ikona`); časová os je na svetlom podklade, takže nepoužívať tokeny `text-white` v tejto sekcii bez úpravy.

## 2026-11-17 – Diagram „Ako to do seba zapadá": tmavý podklad a ikony

**Čo sa zmenilo**: Sekcia diagramu na stránke Business partner (`PartnerDiagram.tsx`) má tmavý podklad (#041D2C) so zaobleniami a jemným svetelným zábleskom za centrom. Piliere 01–04 majú ikony z Higgsfield sady (aktovka, terč, vrstvy, banka) a tri princípy pod diagramom používajú ikony sady (používatelia, stetoskop, váhy). Farby sú zadané priamo, nie cez tokeny.

**Prečo**: Na tomto webe je `white` tmavý atrament a `navy-dark` svetlé pozadie, takže diagram bol na svetlom podklade s textom, ktorý sa pri zmene tokenov prevráti. Viktor 18. 11. 2026 chcel tmavý podklad a vizuálne vylepšenie.

**Dotknuté súbory**: `src/components/PartnerDiagram.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: nepoužívať tokeny `text-white`, `bg-navy-dark` ani `text-teal` v tejto sekcii – na tomto webe ide o opačné farby, než by čitateľ čakal.

## 2026-11-17 – Ikony v prioritných sekciách (27 ikon z Higgsfieldu)

**Čo sa zmenilo**: V sekciách s najväčšou viditeľnosťou sa lucide ikony nahradili vlastnou sadou 27 SVG ikon v rovnakom štýle (`public/ikony/*.svg`). Nový komponent `src/components/Ikona.tsx` vykreslí ikonu na bielom štvorci. Nahradené: piliere na domovskej stránke (`ServicesNebula`, ikony Business partner, Správa majetku, Healthcare marketing); oblasti na stránkach Správa majetku (`WealthAreas`) a Business partner (`BusinessPartnerAreas`); benefity na /sluzby (`PracticalBenefits`); sekcie v `sprava-a-ochrana-majetku/Content.tsx` a `business-partner/Content.tsx`. Nezmenené: `DoctorConcerns` (malé ikony 14–20 px v texte) a ostatné neutrálne lucide ikony (šípky, fajky, menu, kontakt).

**Prečo**: Viktor 17. 11. 2026: web pôsobí lacno a genericky, lucide ikony sú pre prémiových klientov príliš bežné. Prvá sada sa osvedčila; táto sada je jej rozšírenie na všetky hlavné piliere.

**Dotknuté súbory**: `public/ikony/*.svg` (27 nových), `src/components/Ikona.tsx` (nový), `src/components/ServicesNebula.tsx`, `src/components/PracticalBenefits.tsx`, `src/components/BusinessPartnerAreas.tsx`, `src/components/WealthAreas.tsx`, `src/app/(marketing)/sprava-a-ochrana-majetku/Content.tsx`, `src/app/(marketing)/business-partner/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: ikony sú navrhnuté pre tmavomodré pozadie na bielom štvorci – nepoužívať na tmavom pozadí bez štvorca. Handshake a repeat sú slabšie v malej veľkosti, prípadne ich treba prerobiť v ďalšom kole.

## 2026-11-17 – Ikony pre karty na stránke Web a SEO (prvá sada z Higgsfieldu)

**Čo sa zmenilo**: Štyri karty na stránke Web a SEO pre zdravotníctvo (Viditeľnosť, Mobilita, Bezpečnosť, Dosah) už nepoužívajú lucide ikony, ale vlastné SVG z Higgsfieldu (lupa s mapovým pinom, telefón s tepom, štít s fajkou, sieť/glóbus). Ikony sú v `public/ikony/` a vykresľujú sa cez obyčajný `<img>` s `aria-hidden`. Každá je na bielom štvorci 64 px, lebo tmavomodrá čiara by na tmavom sklenenom pozadí karty nebola viditeľná. Z importu zmizli nepotrebné lucide ikony `Search`, `Smartphone`, `ShieldCheck`, `Globe`.

**Prečo**: Viktor 17. 11. 2026: web pôsobí lacno a genericky a lucide ikony sú pre prémiových klientov príliš bežné. Zvolená je prvá sada vygenerovaná cez Higgsfield (vektorová, jednotný ťah 68 v mriežke 1024), nie tá v štýle dlaždice, ktorá bola neskôr.

**Dotknuté súbory**: `public/ikony/lupa.svg`, `public/ikony/telefon.svg`, `public/ikony/stit.svg`, `public/ikony/siet.svg` (nové), `src/app/(marketing)/sluzby/web-a-seo-pre-zdravotnictvo/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: ikony sú navrhnuté pre tmavomodré pozadie „atramentu" na bielom štvorci. Ak sa použijú inde na tmavom pozadí bez štvorca, nebudú viditeľné. Ostatné lucide ikony na webe zostávajú – ide o fázu 1 z 3.
## 2026-11-17 – Previerka webu: tmavý blok s ukážkou výsledku, hneď pod hero

**Čo sa zmenilo**: Blok bezplatnej previerky webu je teraz tmavý, vizuálne oddelený od zvyšku stránky a obsahuje ukážku toho, čo lekár dostane – polkruhový ciferník s nameraným časom čakania, pruh s veľkosťou stránky a odpoveď na otázku, či Google vie, že ide o zdravotnícke zariadenie. Blok je **hneď pod hero** na stránke Healthcare marketing (`/sluzby`) aj na stránke Web a SEO; predtým bol len dole na jednej stránke a vizuálne splýval.

**Prečo**: Viktor 17. 11. 2026: prvá verzia bola „nevýrazná, šedá, žiadny vizuálny hook“, a pri kliknutí na sekciu marketingu očakáva ponuku bezplatného rýchleho testu webu hneď, nie na konci stránky.

**Dotknuté súbory**: `src/components/PrevierkaWebu.tsx`, `src/app/(marketing)/sluzby/Content.tsx`, `src/app/(marketing)/sluzby/web-a-seo-pre-zdravotnictvo/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič (premenná `ORDEVIA_PREVIERKA_URL` ostáva z predchádzajúcej zmeny).

**Pozor na**: sekcia používa triedu `mc-dark`. Bez nej svetlá téma prepíše `text-white` na tmavý atrament a nadpis na tmavom pozadí zmizne – stalo sa to pri prvej verzii. Čísla v ukážke (6,5 s, 4,5 MB) sú namerané na skutočnom webe 17. 11. 2026, nie ilustračné; pri zmene sa musia znova zmerať. Na stránke majú byť podľa `globals.css` najviac dva tmavé bloky – na oboch stránkach je to tento a pätička.

## 2026-11-17 – Previerka webu zadarmo na stránke Web a SEO

**Čo sa zmenilo**: Na stránke Web a SEO pre zdravotníctvo pribudol formulár „Čo vidí pacient, keď otvorí váš web?“. Lekár zadá adresu svojho webu a e-mail; previerku vykoná CRM Ordevia a správu mu pošle e-mailom. Nová serverová trasa `/api/previerka` požiadavku preposiela do CRM.

**Prečo**: Rozhodnutie Viktora 17. 11. 2026. Pôvodný zámer bol dať na stránku ukážkový audit cudzieho webu (PR #154 a #155); Viktor ho zamietol s tým, že lekára nezaujíma stav anonymnej ambulancie, ale jeho vlastný web. Previerka dáva to isté, ale o jeho webe – a z každého vyplnenia vzniká v CRM kontakt a návrh obchodnej príležitosti.

**Dotknuté súbory**: `src/components/PrevierkaWebu.tsx` (nový), `src/app/api/previerka/route.ts` (nový), `src/app/(marketing)/sluzby/web-a-seo-pre-zdravotnictvo/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: premenná `ORDEVIA_PREVIERKA_URL` v projekte vo Verceli – adresa rozhrania CRM (zadanie #4541 v `Mediconect-sk/Ordevia`). Doplní Cowork, keď bude rozhranie nasadené.

**Pozor na**: kým premenná nie je nastavená, formulár sa tvári korektne a oznámi, že previerka sa pripravuje – stránku teda možno nasadiť aj pred dokončením CRM časti. Trasa `/api/previerka` zámerne nevolá CRM z prehliadača (cudzia doména, verejná adresa rozhrania) a odmieta lokálne a vnútorné adresy. Formulár má pascu na roboty (skryté pole `web2`) a limit 3 odoslania na IP za 10 minút.

## 2026-11-17 – Microsoft Clarity: správanie návštevníka, až po súhlase

**Čo sa zmenilo**: Web vie merať, čo návštevník na stránke naozaj robí – mŕtve a zúrivé kliky, skrolovanie, nahrávky relácií. Pribudol komponent `Clarity.tsx`, zapojený do `Analytics.tsx` vedľa Vercel Analytics a Google Analytics. Zapína sa premennou `NEXT_PUBLIC_CLARITY_ID`; bez nej sa nenačíta nič.

**Prečo**: Rozhodnutie Viktora 17. 11. 2026. Audit mediconect.sk aj modul Audit webu v CRM vedia povedať, čo na stránke je a ako je rýchla, ale nie, kde sa návštevník zasekne. Clarity je jediný bezplatný zdroj skutočného správania; predikčné nástroje (Attention Insight) Viktor zatiaľ odmietol.

**Dotknuté súbory**: `src/components/Clarity.tsx` (nový), `src/components/Analytics.tsx`, `.env.example`, `SECURITY_NOTES.md`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: (1) založiť projekt na clarity.microsoft.com pre doménu mediconect.sk; (2) v jeho nastaveniach prepnúť **Masking → Strict**; (3) vložiť `NEXT_PUBLIC_CLARITY_ID` do premenných projektu `antigravity-web` vo Verceli (Production aj Preview) a nasadiť. Do tej doby je zmena na webe nečinná.

**Pozor na**: Clarity nemá obdobu Consent Mode – buď beží a zbiera, alebo nebeží. Preto sa skript **vkladá až po súhlase**, nie s odmietnutým súhlasom ako GA. Stav „pred súhlasom sa nenačíta žiadny cudzí skript", ktorý web dnes má, zostáva zachovaný. Po odvolaní súhlasu sa už načítanému skriptu pošle `clarity("consent", false)`; odstrániť ho z bežiacej stránky nevieme, pri ďalšom načítaní sa už nevloží.

## 2026-11-15 – Úvodný nadpis: „…a všetko ostatné"

**Čo sa zmenilo**: Úvodný nadpis na domovskej stránke má koniec „O prax, pacientov a všetko ostatné sa postaráme my." (predtým „…a majetok sa postaráme my."). Časť „Vy liečite." zostáva zvýraznená ako doteraz.

**Prečo**: Viktor 15. 11. 2026 navrhol širšie znenie – majetok je len jedna z oblastí, ktoré web pokrýva, a „všetko ostatné" zahŕňa aj ďalšie piliere.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: nadpis je v `h1`, meta popis stránky a Open Graph text sa ním neriadia – ostávajú pôvodné.

## 2026-11-15 – Pilier 01 sa opäť volá „Business partner"

**Čo sa zmenilo**: Názov prvého piliera „Založenie a rast praxe" (v diagramoch skrátene „Založenie a rast") je na celom webe vrátený na „Business partner": hlavné menu (lišta aj mobil), pätička, stránka 404, štítok stránky `/business-partner`, diagram partnera, hmlovina služieb, mapa Ordinačného indexu a text O nás. Adresy sa nemenia.

**Prečo**: Rozhodnutie Viktora 15. 11. 2026 („vráť späť názov sekcie Založenie… na Business partner").

**Dotknuté súbory**: `SiteHeader.tsx`, `SiteFooter.tsx`, `PartnerDiagram.tsx`, `ServicesNebula.tsx`, `src/app/not-found.tsx`, `business-partner/Content.tsx`, `o-nas/Content.tsx`, `ordinacny-index/RelationMap.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: opisné vety „Založenie a rast ambulancie…" v popise stránky pre vyhľadávače (`seo.ts`) a veta na stránke Pre lekárov ostali – opisujú službu, nie sú názvom piliera.

## 2026-11-14 – Článok o s.r.o.: spresnenia od autora (Ing. Jakub Buchel)

**Čo sa zmenilo**: Štyri spresnenia od autora po kontrole zverejneného článku: (1) mzda odborného zástupcu je „potrebná“, nie „povinná“ – popri pracovnej zmluve pripadá do úvahy aj dohoda o pracovnej činnosti (ak ju akceptuje samosprávny kraj) a minimálny mzdový nárok platí len pri pracovnom pomere; rovnako upravená prvá častá otázka („Odporúčame áno.“) a pre súlad aj rámček Krátka odpoveď; (2) pri licenčnej odmene doplnená povinnosť firmy oznámiť nezrazenú daň do konca januára a lehota odvodu zrazenej dane; (3) pri pôžičke z firmy doplnená cena obvyklá úroku a zmiernené „posúdi“ na „môže posúdiť“; (4) pri dividendách doplnené, že nezakladajú nárok na dôchodok ani nemocenské dávky.

**Prečo**: Autor (BILVAO) chcel, aby článok v ničom nebol prísnejší, než hovorí zákon. Čísla, sadzby a výpočty potvrdil ako správne.

**Dotknuté súbory**: `content/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze.mdx`.

## 2026-11-14 – Blok Ordinačného indexu aj pod marketingovými článkami

**Čo sa zmenilo**: Články *Vaša zubná ambulancia platí za pacientov, ktorých už má* a *Marketing v zdravotníctve: čo ambulancia smie a čo funguje* majú pod textom blok Ordinačného indexu vo variante `marketing` („Skôr než investujete do marketingu, zmapujte celú ambulanciu.“).

**Prečo**: Rozhodnutie Viktora 14. 11. 2026 („pridaj“) – rovnaké prepojenie s Indexom ako na stránkach Healthcare marketingu.

**Dotknuté súbory**: `content/blog/marketing-v-zubnej-ambulancii.mdx`, `content/blog/marketing-v-zdravotnictve.mdx`.

## 2026-11-14 – Článok o s.r.o.: odstránená fotka mincí

**Čo sa zmenilo**: Z článku *Ambulancia v s.r.o.: ako si lekár vyberá peniaze z vlastnej firmy* bola odstránená fotka stĺpčekov mincí v časti o dividendách. Súbor `public/images/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze/dividendy-mince.webp` bol následne zmazaný so súhlasom Viktora („zmaž“, 14. 11. 2026).

**Prečo**: Pokyn Viktora 14. 11. 2026 („tento obrázok preč“).

**Dotknuté súbory**: `content/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze.mdx`.

## 2026-11-14 – Zdieľanie článkov na Facebooku a LinkedIne: JPG náhľad 1200 × 630

**Čo sa zmenilo**: Každá titulná fotka článku má vedľa seba JPG verziu 1200 × 630 s príponou `-og.jpg` (vytvorené pre všetkých 6 článkov). Stránka článku ju posiela ako `og:image` aj s rozmermi (`og:image:width`/`height`) a popisom; `twitter:image` už nie je všeobecný obrázok webu, ale titulná fotka článku. Ak JPG chýba, použije sa pôvodná titulná fotka.

**Prečo**: Viktor 14. 11. 2026 zdieľal článok na Facebook a náhľad neniesol článok. Hlavná príčina: článok ešte nebol zverejnený (produkčná adresa vracala 404, Facebook zobrazil všeobecný obrázok webu). Pri kontrole sa ukázali dve ďalšie slabiny aj pre zverejnené články: náhľad bol vo formáte WebP (Facebook a LinkedIn ho nezobrazujú spoľahlivo) a bez rozmerov (Facebook pri prvom zdieľaní často obrázok vynechá), a `twitter:image` bol vždy všeobecný obrázok webu.

**Dotknuté súbory**: `src/app/(marketing)/blog/[slug]/page.tsx` (funkcia `ogImageForPost`), `public/images/blog/**/*-og.jpg`, `BLOG.md`.

**Čo treba doplniť ručne**: pri každom novom článku vytvoriť k titulnej fotke aj `<názov>-og.jpg` (1200 × 630). Po zverejnení článku, ktorý už niekto skúšal zdieľať pred zverejnením, treba vo Facebook Sharing Debuggeri (developers.facebook.com/tools/debug) dať „Scrape Again“ – Facebook si inak pamätá starý náhľad.

**Pozor na**: Facebook si náhľad ukladá. Zmena obrázka sa na už zdieľanej adrese prejaví až po novom načítaní v Sharing Debuggeri.

## 2026-11-14 – Blok Ordinačného indexu pod článkom blogu (frontmatter `indexVariant`)

**Čo sa zmenilo**: Článok blogu môže vo frontmatteri zapnúť blok Ordinačného indexu pod textom (`indexVariant: dane` a pod.). Použije sa existujúci komponent `OrdinacnyIndexHook` s rovnakými variantmi textov ako na stránkach pilierov; blok sa vykreslí medzi článkom a súvisiacimi článkami. Prvý článok s blokom: *Ambulancia v s.r.o.: ako si lekár vyberá peniaze z vlastnej firmy* (variant `dane` – „Koľko z toho, čo ambulancia zarobí, sa k vám dostane a akou cestou?“).

**Prečo**: Pokyn Viktora 14. 11. 2026 – CTA pod článkom prepojené s témou Ordinačného indexu. Článok o výbere peňazí zo s.r.o. je presne jedna z dvanástich oblastí Indexu (výber zisku z firmy), takže CTA nadväzuje na tému, nie je všeobecná reklama.

**Dotknuté súbory**: `src/lib/blog.ts` (pole `indexVariant`, kontrola povolených hodnôt), `src/app/(marketing)/blog/[slug]/page.tsx`, `content/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze.mdx`, `BLOG.md`.

**Pozor na**: neplatná hodnota `indexVariant` sa ticho ignoruje (blok sa nezobrazí). Texty blokov sa menia na jednom mieste – v `OrdinacnyIndexHook.tsx` – a platia zároveň pre stránky pilierov; slovník Indexu (bez „audit“, „diagnóza“, časových údajov) podľa CLAUDE.md.

## 2026-11-14 – Článok „Ambulancia v s.r.o.: ako si lekár vyberá peniaze z vlastnej firmy" (autor Ing. Jakub Buchel, BILVAO)

**Čo sa zmenilo**: Nový článok `content/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze.mdx` z podkladu partnera BILVAO (docx), redakčne upravený a doplnený: krátka odpoveď na začiatku, minimálne mzdové nároky 2026 aj 2027, upozornenie, že hranica 10 % / 21 % sa počíta z tržieb (nie zo zisku) s modelovým prepočtom pri zisku 40 000 €, výnimka 10 % pre dividendy zo zisku za rok 2024, postup výplaty dividendy v troch krokoch, FAQ (3 otázky) a zdroje pod číslami. `MetricGrid` s dvomi dlaždicami ostáva v dvoch stĺpcoch aj na desktope (predtým prázdny tretí stĺpec, čísla sa lámali). Čísla v článku majú nezlomiteľné medzery. Autor môže mať vlastné `worksFor` (externý autor sa v schéme `Person` neuvádza ako zamestnanec Mediconectu). Nový autor `jakub-buchel` v `content/authors.ts`, nová kategória blogu `dane-a-majetok` (odkazuje na `/sprava-a-ochrana-majetku/danove-poradenstvo`). Stránka Efektívna správa daní má v sekcii odkazov nový odkaz na článok – prepojenie je obojsmerné. Fotky (len predmety, bez osôb) z Unsplash, licencia Unsplash – bezplatné komerčné použitie: fonendoskop na eurách (photo-1710922962986-a9e8de6dbb68), kalkulačka s eurami (photo-1730789701634-5386e7271462), stĺpčeky mincí (photo-1534951009808-766178b47a4f), zápisník a notebook (photo-1759752393718-7b57f6da3caa).

**Prečo**: Pokyn Viktora 14. 11. 2026 – článok partnera do blogu, prepojený so stránkou daňového poradenstva. Fakty overené k 14. 11. 2026: sadzby DPPO 10/21/24 % (Finančná správa), dividendy 7 % zo zisku za 2025+ a 10 % za 2024, minimálne mzdové nároky 1 379 € / 1 495 € (oznámenie 244/2025 Z. z.) a pre 2027 1 436 € / 1 552 € (233/2026 Z. z.).

**Dotknuté súbory**: `content/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze.mdx`, `content/authors.ts`, `src/lib/blog.ts`, `src/components/blog/MdxComponents.tsx`, `src/app/(marketing)/blog/[slug]/page.tsx`, `src/app/(marketing)/sprava-a-ochrana-majetku/danove-poradenstvo/Content.tsx`, `public/images/blog/ambulancia-v-sro-ako-si-lekar-vybera-peniaze/*.webp`, `public/images/autori/jakub-buchel-foto.webp` (nový názov, aby sa neukazoval obrázok z cache), `BLOG.md`.

**Čo treba doplniť ručne**: nič – fotku autora dodal Viktor 14. 11. 2026 (pôvodne dočasný avatar s iniciálami), uložená ako výrez 400 × 400 px v `public/images/autori/jakub-buchel-foto.webp` (nový názov, aby sa neukazoval obrázok z cache).

**Pozor na**: pravidlo z `BLOG.md` „autor je Tomáš Kuchta" tu neplatí – ide o externého autora na pokyn Viktora. Čísla v článku sú viazané na rok 2026; v januári 2027 treba prepísať minimálne mzdové nároky v texte na roky 2027/2028 a overiť sadzby.

## 2026-11-14 – „Daňový poradca" nahradený „daňovým partnerom" na celom webe

**Čo sa zmenilo**: Všeobecné „s daňovým poradcom" / „+ advokát, daňový poradca" je na všetkých stránkach nahradené „daňovým partnerom" (Holdingová štruktúra, Architektúra majetku, Nadačné schémy, Lifestyle Property, prehľad Správy majetku, Predaj kmeňa a praxe, Obchodné partnerstvo, Pre lekárov, hmlovina služieb, `llms.txt`, popis Holdingu v `seo.ts`).

**Prečo**: Rozhodnutie Viktora 14. 11. 2026 („nahraď"), nadväzuje na záznam nižšie: kým nemáme vlastného daňového poradcu zapísaného v SKDP, web hovorí o partnerovi.

**Dotknuté súbory**: 11 súborov v `src` (stránky pilierov, `ServicesNebula.tsx`, `llms.txt/route.ts`, `seo.ts`), `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: zámerne ostali tri vety o tom, kto smie daňové poradenstvo poskytovať – právna poznámka stránky Dane („daňový poradca zapísaný v SKDP") a dve vety na Ordinačnom indexe (`Content.tsx`, `faq.ts`) – a „Advokát, v spolupráci s daňovými expertmi" na Ordinačnom indexe.

## 2026-11-14 – Dane: bez prísľubu člena SKDP, štyri nové oblasti

**Čo sa zmenilo** (stránka `/sprava-a-ochrana-majetku/danove-poradenstvo`):
- Namiesto „daňového poradcu – člena SKDP" stránka hovorí o partnerskej účtovnej a daňovej kancelárii: podnadpis, úvod, krok 02 („+ daňový a účtovný partner"), výstup kroku 01 („Zadanie pre partnera"), modelová situácia, výstup „Daňová analýza a odporúčania", výzva na konci.
- Karta Daňové priznania: „…komunikácia so správcom dane na základe plnomocenstva".
- Právna poznámka: „Daňové a účtovné služby poskytuje partnerská spoločnosť BILVAO s. r. o. Daňové poradenstvo v rozsahu zákona o daňových poradcoch poskytuje daňový poradca zapísaný v SKDP. Mediconect koordinuje, daňové služby neposkytuje." + `FINANCE_DISCLOSURE`.
- „Čo konkrétne robíme" má 10 kariet (predtým 6): pribudli DPH pri doplnkových službách, Zamestnanie rodiny a odmeny, Odvody pri živnosti popri úväzku, Licenčné odmeny.
- Holding: doplnené „vrátane posúdenia, či sa oplatí". Predaj praxe: „Prevod podniku alebo podielu, DPH a zdanenie predaja".
- Rovnaký text ako podnadpis mala karta v prehľade Správy majetku (`WealthAreas.tsx`) a popis stránky pre vyhľadávače (`seo.ts`) – upravené zhodne.

**Prečo**: Pripomienky daňového partnera (14. 11. 2026). Interne daňového poradcu – člena SKDP zatiaľ nemáme, zápis je možný najskôr od januára 2027; web nemá sľubovať, čo neplatí. Nové oblasti sú témy, ktoré lekári reálne riešia.

**Dotknuté súbory**: `danove-poradenstvo/Content.tsx`, `sprava-a-ochrana-majetku/Content.tsx`, `Sections.tsx`, `holdingova-struktura/Content.tsx`, `o-nas/Content.tsx`, `ordinacny-index/Content.tsx`, `src/components/WealthAreas.tsx`, `src/lib/seo.ts`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: po zápise do SKDP rozhodnúť, či sa vráti pôvodné znenie (je v histórii gitu pred týmto záznamom).

**Pozor na**: „člen SKDP" je nahradený aj na ostatných stránkach (prehľad Správy majetku a jeho sekcie, Holdingová štruktúra, O nás, Ordinačný index, popis prehľadu v `seo.ts`) – „partnerská účtovná a daňová kancelária", v krátkych štítkoch „daňový partner". SKDP ostáva len vo vetách o tom, kto smie poskytovať daňové poradenstvo: právna poznámka stránky Dane a dve vety na Ordinačnom indexe (`Content.tsx`, `faq.ts`). Všeobecné „s daňovým poradcom" bez SKDP ostalo. Údaj o odvodoch (poistenie od 1. dňa 6. mesiaca po začatí podnikania, účinné od 2026) a e-faktúry od 2027 sú viazané na platnú legislatívu; pri zmene zákona kartu upraviť.

## 2026-11-12 – Web bez neoverených prísľubov „mesačného prehľadu“

**Čo sa zmenilo**: Zo všetkých stránok zmizol prísľub mesačného prehľadu čísel. Slová „mesačný prehľad“ nahradilo „kľúčové čísla“ (`BusinessPartnerAreas.tsx`, `ServicesNebula.tsx`, popis v `seo.ts`, stránka Efektívna ambulancia vrátane kroku 4 a zoznamu výstupov). Krok 04 „Dlhodobá starostlivosť“ na domovskej stránke už nesľubuje „pravidelné konzultácie“ ani „písomný prehľad“, ale osobného poradcu a dlhodobú starostlivosť (`HomeContent.tsx`).

**Prečo**: Viktor 12. 11. 2026 – web nemá sľubovať, čo služba nerobí. Mesačný prehľad čísel nie je v brožúre MyMedical ani v definícii Ordinačného indexu (tá hovorí o aktualizácii raz ročne). Brožúra dokumentuje osobného poradcu a dlhodobú starostlivosť.

**Dotknuté súbory**: `src/components/BusinessPartnerAreas.tsx`, `src/components/ServicesNebula.tsx`, `src/lib/seo.ts`, `src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/business-partner/efektivna-a-ziskova-ambulancia/Content.tsx`.

**Čo treba doplniť ručne**: rozhodnúť o „ročnej revízii“ a „pravidelnej kontrole“ na podstránkach Správa a ochrana majetku a Správa podnikateľských rizík (nemenili sa; v brožúre nie sú doslovne) a o texte „Mesačný reporting“ na `/vysledky` (ide o report marketingových kampaní, nemenil sa).

**Pozor na**: Do textov o službách nevracať frekvenciu výstupov (mesačne, štvrťročne), kým ju Viktor nepotvrdí.


## 2026-11-12 – Menu: „O nás" na začiatku, Výsledky v „Healthcare marketing"

**Čo sa zmenilo**: V hlavnom menu (lišta aj mobilné menu) je „O nás" prvá položka, pred piliermi. Odkaz „Výsledky" sa presunul z ponuky „O nás" (ostali O nás a Blog) na koniec ponuky druhého piliera. Ten sa na celom webe volá „Healthcare marketing" (predtým „Pacienti a marketing"): v menu, pätičke, na stránke 404, v štítku stránky `/sluzby`, v diagramoch pilierov, na ceste lekára, v mape Ordinačného indexu a v texte O nás. Adresy stránok sa nemenia.

**Prečo**: Rozhodnutie Viktora 12. 11. 2026. Výsledky sú dôkaz marketingovej práce, preto patria k marketingu; firma sa má v lište predstaviť ako prvá.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `SiteFooter.tsx`, `PartnerDiagram.tsx`, `ServicesNebula.tsx`, `CestaLekara.tsx`, `src/app/not-found.tsx`, `src/app/(marketing)/sluzby/Content.tsx`, `o-nas/Content.tsx`, `ordinacny-index/RelationMap.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: názov piliera je na viacerých miestach napísaný natvrdo, pri ďalšom premenovaní treba hľadať v celom `src`. Ponuka „O nás" sa už nezarovnáva doprava (`alignRight`), lebo je prvá vľavo. Staršie záznamy changelogu a dokumenty používajú pôvodný názov.
## 2026-11-12 – Domovská stránka: odstránená sekcia „Čo dostanete za prvý rok“

**Čo sa zmenilo**: Zo `HomeContent.tsx` zmizla celá sekcia `#prvy-rok` (nadpis a tri karty Písomný plán, Mesačný prehľad, Ročná revízia). Odkaz na Ordinačný index zostáva cez `OrdinacnyIndexHook` vyššie na stránke.

**Prečo**: Viktor 12. 11. 2026 – karty sľubovali výstupy, ktoré služba reálne nedodáva. Pôvodný zámer (odkaz na Index pod kartami) tým odpadol; z ponuky ostáva len Index.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Odkaz `#prvy-rok` už neexistuje (v kóde naň nič neodkazuje). Do sekcií o výstupoch spolupráce nevracať prísľuby „mesačný prehľad“ a „ročná revízia“, kým ich služba nedodáva; rovnaké názvy sú ešte v podstránkach Business partner a Správa a ochrana majetku, tie sa nemenili.

## 2026-11-12 – Ordinačný index: text karty „Čo to je“

**Čo sa zmenilo**: Text karty „Čo to je“ na `/ordinacny-index` je teraz „Rozhovor, online dotazník a detailný obraz vašej ambulancie s Implementačným plánom, ktorý určí priority a poradie krokov.“ (`ordinacny-index/Content.tsx`).

**Prečo**: Viktor 12. 11. 2026 – pôvodná formulácia „Ordinačný index: prehľadný obraz“ opakovala názov služby a slovo „prehľadný“ sa už používa v podnadpise stránky.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/Content.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Slovník Ordinačného indexu platí aj tu: výstup služby je Ordinačný index, jeho súčasťou je Implementačný plán.

## 2026-11-12 – Ordinačný index: opravené hroty šípok v mape vzťahov

**Čo sa zmenilo**: Šípky mapy majú pred hrotom rovný úsek (26 px) a hrot je menší (`markerWidth` 5 namiesto 7).

**Prečo**: Viktor 12. 11. 2026 – hroty mierili mimo smeru čiary, lebo sa krivka k nim blížila šikmo, a boli príliš veľké.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/RelationMap.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Pri novej väzbe typu `curve`, `under` alebo `back` vždy skončiť krivku rovným úsekom (`run`), inak hrot opäť zmieri.

## 2026-11-12 – Ordinačný index: karta Doplnkové služby vedie na Affiliate spoluprácu

**Čo sa zmenilo**: Odkaz karty oblasti D „Doplnkové služby“ v mape vzťahov sa presmeroval z `/business-partner/financovanie-liecby` na novú stránku `/sluzby/affiliate-spolupraca` (`RelationMap.tsx`).

**Prečo**: Viktor 12. 11. 2026 – po premenovaní karty na „Doplnkové služby“ (pasívne príjmy a obchodné príležitosti) jej Financovanie liečby obsahovo nesedelo; nová stránka je presne o tomto. Vetva `fix/farba-majetok` bola zlúčená s `main` (po PR #140, #141 iných relácií), v `Content.tsx` ostala farba kariet z tejto vetvy.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/RelationMap.tsx`, `Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Na Index pracuje viac relácií naraz (PR #140, #141 boli v `main` bez nášho vedomia); pred každou zmenou urobiť `git fetch` a pozrieť `origin/main`.

## 2026-11-12 – Nová podstránka Affiliate spolupráca

**Čo sa zmenilo**: Pribudla stránka `/sluzby/affiliate-spolupraca` v sekcii Pacienti a marketing (menu, prehľad služieb `/sluzby`, `ROUTES`, sitemap, `llms.txt`). Obsah vychádza z brožúry Mediconect s. 16–17: pacienti nakupujú súvisiace služby inde, tri typy partnerov (výrobca produktov, diagnostika, predajca tovaru), postup v štyroch krokoch a pravidlá spolupráce. Bez finančného sprostredkovania (Viktor: „vyhoď zmienky o fin. sprostredkovaní“), preto sa nezobrazuje `FINANCE_DISCLOSURE`.

**Prečo**: Viktor 12. 11. 2026 – nová služba pre lekárov, ktorá prepája ambulanciu s partnermi. Z brožúry sa zámerne **nepreberajú** tvrdenia „bez akejkoľvek námahy a rizika získate dodatočné finančné prostriedky“ a „monetizácia vám prinesie vyššie príjmy“ (prísľub výnosu, pravidlo NBS a etika povolania) ani slovo „neetické“ v pôvodnom význame; nahradené pravidlami (súhlas pacienta, otvorenosť, liečba na prvom mieste, žiadne sľuby výnosu).

**Dotknuté súbory**: `src/app/(marketing)/sluzby/affiliate-spolupraca/{page,Content}.tsx`, `src/lib/seo.ts`, `src/components/SiteHeader.tsx`, `src/app/(marketing)/sluzby/Content.tsx`, `src/app/llms.txt/route.ts`, `SEO.md`.

**Čo treba doplniť ručne**: (1) ak sa finančné služby na stránku vrátia, doplniť `FINANCE_DISCLOSURE`; (2) právne overenie – odporúčanie liekov a pomôcok s odmenou pre lekára podlieha pravidlám zákona o liekoch a etickému kódexu, preto stránka lieky nespomína (len doplnky výživy a dietetické potraviny); pred spustením nechať posúdiť advokátom. (3) Zoznam skutočných partnerov a podmienky odmeny. (4) Ak sa použije fotografia lekára, nepoužívať fotky osôb z brožúry bez licencie.

**Pozor na**: Odmena sa na webe neuvádza číslom ani ako zaručený príjem. Zdravotné údaje pacientov sa nepoužívajú (pravidlo z Ordevie: záujem = obchodná kategória so súhlasom). Texty „Tri typy partnerov“ sú v HTML vždy (bez rozbaľovania).

## 2026-11-12 – Ordinačný index: čitateľné nadpisy na tmavých kartách pod mapou

**Čo sa zmenilo**: Nadpisy v dvoch tmavých kartách pod mapou vzťahov („Kde sa začína", „Kam všetko ústi") sú biele. Predtým boli tmavomodré na tmavomodrom podklade a takmer ich nebolo vidieť.

**Prečo**: Viktor 12. 11. 2026 poslal snímku s nečitateľnými nadpismi. Príčina: globálne pravidlo `h3 { color: var(--mc-navy) }` v `globals.css` prebíja farbu zdedenú z karty.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/Content.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Nadpis `h2`–`h4` na tmavom podklade mimo bloku `.mc-dark` potrebuje farbu určenú priamo, inak dostane tmavomodrú z globálneho pravidla.

## 2026-11-12 – Ordinačný index: skupina Majetok v modrej namiesto hnedej

**Čo sa zmenilo**: Farba skupiny „Majetok a štruktúra“ v mape vzťahov a v príbehoch sa zmenila z hnedej `#8A5A2B` na kráľovskú modrú `#2B4C9B`.

**Prečo**: Viktor 12. 11. 2026 – hnedá nie je v palete značky (tmavomodrá a tyrkysová) a pri majetku pôsobila ako drevo a káva, nie prémiovo. Z navrhovaných odtieňov je modrá jediná, ktorá je odlišná od navy, tyrkysovej a bridlicovej skupiny.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/RelationMap.tsx`, `Stories.tsx`, `Content.tsx`.

**Nadpisy kariet pod mapou**: na tmavých kartách boli nadpisy tmavé na tmavom (globálna farba `h3`); farba sa nastavuje inline (`style={{ color }}`), lebo nevrstvené pravidlo `h3 { color }` v `globals.css` prebije aj triedu `text-[#fff]` z vrstvy utilities (prvý pokus s triedou nestačil). Pozor: pri nových kartách na tmavom podklade nastaviť farbu nadpisu inline.

**Oblasť D**: premenovaná zo „Služby a samoplatcovia“ (Čo ponúkam nad rámec poisťovne) na „Doplnkové služby“ s popisom „Pasívne príjmy a obchodné príležitosti“ (Viktor 12. 11. 2026) v `RelationMap.tsx` a `Stories.tsx`. Pozor: „pasívne príjmy“ nesmie znieť ako prísľub výnosu (pravidlo NBS).

**Legenda pod mapou**: odstránená celá (šípka, štítok „kritická“, tyrkysový štvorec), Viktor 12. 11. 2026 „úplne vyhoď“. Význam šípky vysvetľuje úvodný odsek nad mapou, kritické oblasti vysvetľuje karta pod mapou.

**Oblasť E**: premenovaná z „Objednávanie a IT“ (Termíny a systémy) na „CRM + AI“ (konečné znenie Viktora; skúšali sa aj „Ordevia Connect“ a „Ordevia Conect“, vrátené) s popisom „Objednávanie a komunikácia s pacientmi“ (Viktor 12. 11. 2026; najprv „CRM + AI“, potom upravené na názov produktu; karta vedie na stránku Ordevia Connect) v `RelationMap.tsx` a `Stories.tsx`. Písmeno E zodpovedá časti dotazníka, ten sa nemení.

**Odznaky „kritická“**: jantárová/hnedá `#B45309` nahradená jasnejšou červenou `#C0392B` (rámčeky kariet, odznaky, karta „Kritické oblasti“ je biela s červeným rámčekom, ružový podklad sa zavrhol – Viktor), Viktor 12. 11. 2026 – tagy ostali hnedé. Červená má signalizovať dôležitosť, nie strašiť; nepoužívať ju inde.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Štyri skupiny majú farby navy `#0A2B40`, tyrkysová `#1D6B78`, bridlicová `#3A5A7A`, modrá `#2B4C9B`; pri novej skupine voliť odtieň, ktorý sa od nich dá rozlíšiť. Červená `#C0392B` je len pre „kritické“.

## 2026-11-12 – Ordinačný index: karty mapy vzťahov vedú na stránky služieb

**Čo sa zmenilo**: Každá z dvanástich kariet mapy vzťahov na `/ordinacny-index` je odkaz na stránku súvisiacej služby (napr. „Vízia a ciele" → Štart vlastnej ambulancie). Karta sa pri prejdení myšou jemne zdvihne a má viditeľný obrys pri ovládaní klávesnicou. Rozloženie, šípky ani texty sa nemenia.

**Prečo**: Viktor 12. 11. 2026 – po kliknutí na kartu má návštevník prejsť na príslušnú stránku.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/RelationMap.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: Cieľ karty je pole `href` v `PILLARS`; pri premenovaní alebo zrušení stránky služby treba odkaz upraviť tam.
## 2026-11-12 – Ordinačný index: ladenie textov, postup o 3 krokoch, nové ikony

**Čo sa zmenilo**: Nový nadpis „Vaša ambulancia ako celok: dvanásť oblastí, jedna mapa“ a podnadpis bez slova „audit“. Medzinadpis „Holistický pohľad na ambulanciu ako na firmu“. Nová definícia služby (ucelený pohľad od vízie po odovzdanie praxe; výstup = Ordinačný index s Implementačným plánom). Karty „Čo to je“ a „Čo to nie je“ prepísané, ikony kariet nahradili 3D obrázky (`ikona-1..3.webp`). Postup má 3 kroky (rozhovor → online dotazník → Ordinačný index), bez „60 minút“; zmluva o mlčanlivosti je súčasť prvého kroku. „Tri priority“ → „Priority“. „Audit zopakujeme“ → „Index aktualizujeme najmenej raz ročne“. Slovo „audit“ nahradené „mapa“ v `seo.ts` (title, popis) a v `SiteHeader.tsx`.

**Prečo**: Viktor 12. 11. 2026 – „audit“ pôsobí strašiaco a nesedí k vizuálnej, nehodnotiacej línii; čas stretnutia je zbytočný, keď klient vypĺňa dotazník online; definícia má upokojiť, nie vystrašiť. Ročná aktualizácia je súčasť ceny.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/Content.tsx`, `src/lib/seo.ts`, `src/components/SiteHeader.tsx`, `src/components/OrdinacnyIndexLogo.tsx` (komentár), `public/images/ordinacny-index/ikona-1..3.webp`, `CLAUDE.md` (slovník), `SEO.md`.

**Karta „Čo to nie je“**: prepísaná pokojnejšie, konečné znenie určil Viktor 12. 11. 2026; význam ostáva, nič sa nesľubuje (pravidlo NBS).

**Tri karty pod mapou**: „Kde sa začína“, „Kam všetko ústi“, „Kritické oblasti“ prevzaté z návrhu matice (Viktor 12. 11. 2026, „pridaj“). Matica sama, jej čísla a stĺpec „Dosah“ na web nejdú (rozhodnutie o vizuálnej sekcii); text je bez počtov a bez slova „audit“.

**Záverečný claim definície**: „Najprv zmapujte celú ambulanciu, potom investujte.“ nahradený claimom z brožúry MyMedical „Vy chránite životy. My váš životný štandard.“ (Viktor 12. 11. 2026). Claim je vycentrovaný, znak Indexu vedľa neho sa odstránil (Viktor). Z brožúry sa zámerne nepreberá zdravotnícka symbolika (imunita, diagnóza, liečba); pre Ordinačný index to zakazuje slovník v `CLAUDE.md`.

**Karta „Pre koho to je“**: začiatok vety určil Viktor 12. 11. 2026 („majiteľ, spoluvlastník ambulancie alebo kliniky, nezávislý a komplexný pohľad“); koniec vety určil tiež Viktor: „…ako na firmu a potenciál jej ďalšieho rastu“.

**Podnadpis (hero)**: začiatok „Úvodný rozhovor, dôsledná analýza a prehľadný výstup“, znenie určil Viktor 12. 11. 2026 (riziká, strácanie efektivity, unikajúce zdroje, príležitosti rastu). Pozor, nesmie sa z neho stať prísľub výnosu alebo úspory (pravidlo o NBS).

**Čo treba doplniť ručne**: nič.

**Pozor na**: Ikony kariet (mapa vzťahov, odškrtnutý zoznam s prečiarknutou lupou, budova ambulancie s kľúčom) sú generované (Higgsfield) v decentnom štýle tenkej linky, tmavomodrá s jedným tyrkysovým prvkom; 3D variant sa zavrhol ako príliš komiksový (Viktor 12. 11. 2026). Biele pozadie je súčasť obrázka (vynútená čistá `#fff`) a sedí len na bielej karte `bg-[#fff]`. Slová „audit“, „60 minút“ ani „tri“ (priority) sa pri službe nevracajú.

## 2026-11-12 – Ordinačný index: vizuálny koncept namiesto ukážky s výsledkami

**Čo sa zmenilo**: Stránka `/ordinacny-index/vzor` sa presunula na `/ordinacny-index` a celá sa prestavala. Na začiatku je definícia služby (čo to je, čo to nie je, pre koho). Nasleduje mapa vzťahov dvanástich oblastí s ikonami a šípkami (`RelationMap.tsx`) a štyri príbehy z praxe s fotografiami a ikonami (`Stories.tsx`), potom postup (približne 60 minút) a obsah Implementačného plánu. Odstránené: prstenec skóre, farebné dlaždice stavov a filter, sieť vzťahov, bublinová matica, príležitosti, časová os 30/90/12, 14-dielny zoznam dotazníka a odkaz na ukážkové PDF. Adresa `/ordinacny-index/vzor` presmerovaná trvalo (301). Odkazy v menu, hooku a `llms.txt` upravené; texty bez slov „ukážka" a „vzor".

**Prečo**: Viktor 12. 11. 2026 – krikľavé bloky s výsledkami a tabuľky pôsobili ako hodnotenie a preťažovali stránku; chce viac vizuálu, menej tabuliek a škál a na začiatku jasné pochopenie služby. Web nemá ukazovať výsledky, len vysvetliť, čo Index mapuje.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/{page,Content,RelationMap,Stories,faq}.tsx|ts`, `public/images/ordinacny-index/pribeh-1..4.webp`, `src/lib/seo.ts`, `next.config.mjs`, `src/components/SiteHeader.tsx`, `src/components/OrdinacnyIndexHook.tsx`, `src/app/llms.txt/route.ts`, `SEO.md`, `brand_guidelines.md`.

**Čo treba doplniť ručne**: nič. Prázdny priečinok `ordinacny-index/vzor/` ostal lokálne (git ho nesleduje, zmazať ho môže Viktor).

**Pozor na**: (1) Fotografie sú vytvorené umelou inteligenciou, pod príbehmi je o tom poznámka – ponechať. (2) Šípky mapy sa dopočítavajú z pozícií kariet; pri zmene poradia kariet treba upraviť `pos` a `EDGES` v `RelationMap.tsx`. Pod 1024 px je mapa zoznam kariet bez šípok. (3) V tomto webe `white` znamená tmavý atrament (svetlý redizajn) – v nových komponentoch pre skutočnú bielu používať `bg-[#fff]` / `text-[#fff]`. (4) Ukážkové PDF zostalo v `public/`, no nie je zalinkované. (5) Skóre sa na webe nezobrazuje; výsledky skutočných klientov sa nikdy nezverejňujú.

## 2026-11-12 – Ordevia v menu ako celý logotyp s dovetkom

**Čo sa zmenilo**: Tlačidlo Ordevia v hlavnej lište je od šírky 1440 px celý logotyp: symbol 34 px (predtým 24), wordmark 21 px (predtým 15) a pod ním dovetok „DIGITÁLNA STAROSTLIVOSŤ" (Kanit 500, verzálky, Teal). Tlačidlo je vysoké 51 px (predtým 36) a široké 211 px (predtým 108).

**Prečo**: Viktor 12. 11. 2026 chcel v menu logo Ordevie s dovetkom z logotypu, väčšie a vyššie – miesto v lište na to je (logo Mediconectu má 54 px, výška hlavičky sa nemení).

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: medzi 1280 a 1439 px a na mobile ostáva pôvodné tlačidlo bez dovetku. S dovetkom pri 1280 px pretieklo o 53 px za okraj lišty. Zmerané pri 375, 1280, 1366, 1440, 1536 a 1920 px bez presahu. Komponent `OrdeviaShowcase` s logom sa na webe nepoužíva, preto sa nemenil.

## 2026-11-11 – Ordinačný index ako plávajúce tlačidlo, Ordevia s nápisom

**Čo sa zmenilo**: Karta Ordinačný index sa presunula z lišty do plávajúceho tlačidla vpravo dole (nad tlačidlom Konzultácia; desktop od 1280 px; na stránkach `/ordinacny-index*` sa neukazuje). Ordevia má v lište nápis „ordevia" vždy (zrušené skrývanie nápisu pod 1600 px). V mobilnom menu ostáva karta Ordinačný index ako predtým.

**Prečo**: Viktor 11. 11. 2026 nechcel, aby boli karty v užšom okne len znakom bez nápisu; Index má byť v pravom hornom rohu alebo plávajúci – zvolené plávajúce, lebo lišta je plná.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: plávajúce tlačidlá majú obal `mc-dark` (inak je nápis tmavý na svetlom pozadí) a môžu čiastočne zakryť obsah vpravo dole. Lišta zmeraná pri 1280, 1366, 1440, 1536 a 1920 px bez presahu. Starší záznam o nápisoch kariet od 1600 px už neplatí.

## 2026-11-11 – MyMedical v hlavnom menu

**Čo sa zmenilo**: MyMedical je samostatná položka v hlavnej lište (medzi „O nás" a kartami Ordinačný index a Ordevia) a samostatný odkaz v mobilnom menu. Z rozbaľovacej ponuky „O nás" sa odstránil (zostali O nás, Výsledky, Blog). Odkaz vedie na `MYMEDICAL.url` v rovnakom okne. Karty Ordinačný index a Ordevia majú nápis až od 1600 px (predtým od 1360 px), pod tým len znak – inak by sa pri 1366 až 1599 px lišta nezmestila.

**Prečo**: Viktor 11. 11. 2026 chce MyMedical viditeľne v hlavnom menu, nie schované v „O nás".

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: ďalšia položka v lište znamená, že hranice sú citlivé (`min-[1280px]` pre menu, `max-[1599px]` pre skrytie nápisov kariet). Zmerané pri 1280, 1366, 1440, 1536, 1599, 1600, 1680 a 1920 px bez presahu. Starší záznam o „O nás" s MyMedical a o hranici 1360 px už neplatí.

## 2026-11-11 – Menu aj v užšom okne: plné menu od 1280 px, Konzultácia mimo lišty

**Čo sa zmenilo**: Plné desktopové menu sa zobrazuje už od **1280 px** (predtým od 1440 px). Tlačidlo **Konzultácia** sa presunulo z lišty do plávajúceho tlačidla vpravo dole (desktop od 1280 px; na `/konzultacia` sa neukazuje; v mobilnom menu ostáva). Vďaka tomu je lišta menej zhustená. Pod 1360 px majú karty Ordinačný index a Ordevia len znak (bez nápisu, `aria-label` ostáva). Pod 1280 px je hamburger.

**Prečo**: Viktor 11. 11. 2026 po zlúčení PR #132 stále nemal v prehliadači menu (okno užšie než 1440 px, napr. priblíženie 150 %) a zhustená lišta s tlačidlom Konzultácia mu nevyhovovala.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: plávajúce tlačidlo môže na úzkych desktopoch čiastočne zakryť obsah vpravo dole. Zmerané pri 1280, 1359, 1360, 1440 a 1920 px bez presahu lišty. Hranice sú `min-[1280px]` a `max-[1359px]` v `SiteHeader.tsx`. Staršie poznámky o hraniciach 1800 a 1440 px nižšie už neplatia.

## 2026-11-11 – Kratsie menu: Výsledky v „O nás“, plné menu od 1440 px

**Čo sa zmenilo**: Odkaz „Výsledky“ sa presunul z hlavnej lišty do rozbaľovacej ponuky „O nás“ (O nás, Výsledky, Blog, MyMedical), na desktope aj v mobilnom menu. Plné desktopové menu sa zobrazuje od **1440 px** (predtým od 1800 px). V lište sú zjednotené veľkosti písma a odsadenia (zrušené `2xl:` zväčšenie odkazov a tlačidla Konzultácia – pri 1536 až 1800 px by presahovali okraj).

**Prečo**: Viktor 11. 11. 2026 zistil, že na živom webe sa menu pri bežnom priblížení prehliadača nezobrazí a ostane len hamburger. Menu bolo príliš dlhé na to, aby sa popri kartách Ordinačný index a Ordevia a tlačidle Konzultácia zmestilo na notebookoch.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: pod 1440 px (napr. 1366 px alebo 1920 px s priblížením 150 %) je stále hamburger. Ak by pribudla ďalšia karta alebo odkaz, treba znova zmerať hranicu (`min-[1440px]` v `SiteHeader.tsx`). Staršia poznámka o hranici 1800 px nižšie už neplatí.

## 2026-11-11 – Číselný Ordinačný index (percento) na stránke, v PDF a v prezentácii

**Čo sa zmenilo**: Ordinačný index má číslo. Každá z dvanástich oblastí má stav Otvorené (0 bodov), Čiastočne (1) alebo Ošetrené (2); index je podiel získaných bodov z možných v celých percentách. Vzor Klienta A: 8 z 24 bodov = **33 %**, rozklad na piliere: Založenie a rast 50 %, Pacienti a marketing 25 %, Prevádzka a manažment 33 %, Majetok a štruktúra 25 %, dve kritické oblasti (zastupovanie, nástupníctvo). Na stránke `/ordinacny-index/vzor` je index v strede prstenca a pri pilieroch, s vysvetlením výpočtu; v PDF a v prezentácii je na snímke „Pripravenosť v dvanástich oblastiach“; definícia produktu to popisuje. Index sa počíta v kóde z jedného zoznamu `PILLARS` (`indexOf`), nezadáva sa ručne.

**Prečo**: Viktor 11. 11. 2026 schválil číselný index. Produkt sa volá index, ale ukazoval len tri stavy; logo (oblúk v „O“) skóre sľubuje. Číslo umožní po roku porovnať zmenu a dať lekárovi jasný pohľad.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/vzor/Content.tsx`, `public/Ordinacny_index_vzor_Mediconect.pdf`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: kontrolné otázky ku každému stavu (aby dva audity dali rovnaký výsledok). Kým nie sú, index je orientačný.

**Pozor na**: index sa neporovnáva s inými ambulanciami a nesmie sa tvrdiť „priemer trhu“ (nie sú dáta). K percentu sa vždy uvádza počet kritických oblastí. Číslo nie je prísľub výsledku ani výnosu.

## 2026-11-11 – „Liečebný plán“ sa volá „Implementačný plán“

**Čo sa zmenilo**: výstup Ordinačného indexu sa všade volá **Implementačný plán** (stránka `/ordinacny-index/vzor`, `ROUTES` v `seo.ts`, `brand_guidelines.md`, tento changelog, PDF vzoru, definícia produktu, prezentácia). Pôvodný názov „Liečebný plán“ sa nepoužíva.

**Prečo**: Viktor 11. 11. 2026: nie je lekár a nelieči, názov ťahá službu k zdraviu, kým index rieši ambulanciu ako firmu (rovnaký dôvod ako pri kríži v logu).

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/vzor/Content.tsx`, `src/lib/seo.ts`, `brand_guidelines.md`, `CLAUDE.md`, `CHANGELOG.md`, `public/Ordinacny_index_vzor_Mediconect.pdf`.

**Čo treba doplniť ručne**: ak existujú e-maily, ponuky alebo príspevky s „Liečebným plánom“ mimo tohto repozitára, treba ich prepísať.

**Pozor na**: skloňovanie (Implementačného plánu, Implementačnom pláne, Implementačným plánom). Slová „liečebné účinky“ v pravidle o pomôckach a longevity sa netýkajú tohto názvu a ostávajú.

## 2026-11-11 – Finálne logo Ordinačného indexu od dizajnéra (web a PDF auditu)

**Čo sa zmenilo**: na web a do PDF vzoru je nasadené finálne logo od dizajnéra (balík „Logotyp – Ordinačný index“, verzia 1.0). Znak je písmeno „O“ ako kruh s tyrkysovým oblúkom (skóre) a bodkou v strede (ambulancia); wordmark je písmo Outfit. Nahradili sa súbory `public/logo/ordinacny-index_*` (horizontálne logo pozitív a negatív, znak pozitív a negatív; PNG 4501 px široké, znak 512 px), prepísal sa `OrdinacnyIndexSymbol` (geometria 1:1 podľa SVG dizajnéra), upravili sa rozmery loga na `/ordinacny-index/vzor` (pomer strán 7,5:1) a prekreslila sa obálka PDF `public/Ordinacny_index_vzor_Mediconect.pdf` (negatív logo na tmavej obálke, bez kríža). Vertikálne logo je pripravené v `public/logo/ordinacny-index/` (zatiaľ sa nepoužíva). Predchádzajúci skúšobný znak s tromi bodmi je zrušený.

**Prečo**: Viktor 11. 11. 2026: logo je hotové (kríž odmietol, index rieši ordináciu ako firmu). Predošlé skúšobné návrhy v kóde boli len provizórium.

**Dotknuté súbory**: `src/components/OrdinacnyIndexLogo.tsx`, `src/app/(marketing)/ordinacny-index/vzor/Content.tsx`, `public/logo/ordinacny-index_*`, `public/logo/ordinacny-index/*`, `public/Ordinacny_index_vzor_Mediconect.pdf`, `brand_guidelines.md`.

**Čo treba doplniť ručne**: (1) prezentácia v Slides má stále starú obálku s krížom, prepíše sa až na Viktorov pokyn; (2) favicon a ikony z balíka (`04_favicon-a-ikony`) sa na web nenasadili, lebo web má favicon Mediconect; (3) overiť názov a logo na ÚPV SR.

**Pozor na**: wordmark sa nekreslí v kóde ani nepíše fontom, vždy sa berie súbor z `public/logo/`. Text „ordinačný index“ v karte hlavného menu je bežný text webu, nie logo. Pod 24 px sa používa len samostatný znak, nie wordmark (minimum podľa logomanuálu: horizontálne 150 px, znak 16 px).

## 2026-11-11 – Identita Ordinačného indexu (logo) a karta v hlavnom menu; hook aj na Business partner

**Čo sa zmenilo**: (1) Ordinačný index má vlastnú identitu: znak (prstenec z 12 segmentov, tri zvýraznené, kríž v strede) a wordmark „ordinačný index“; súbory SVG a PNG v `public/logo/ordinacny-index_*`, komponent `OrdinacnyIndexSymbol`. Pravidlá a farby v `brand_guidelines.md`. (2) V hlavnom menu je samostatná viditeľná karta „ordinačný index“ vedľa karty Ordevia; v mobilnom menu je navrchu a v lište mobilu je znak. (3) Blok `OrdinacnyIndexHook` pribudol aj na stránky piliera Založenie a rast (`/business-partner/*`, variant `rast`). (4) Logo je na stránke `/ordinacny-index/vzor`, v hooku, na obálke PDF a prezentácie.

**Prečo**: služba je komplexný nástroj pre lekára a má byť v menu vždy na očiach (rozhodnutie Viktora 11. 11. 2026). Vlastné logo robí z nej zapamätateľnú podznačku, rovnako ako Ordevia.

**Dotknuté súbory**: `src/components/OrdinacnyIndexLogo.tsx` (nový), `src/components/SiteHeader.tsx`, `src/components/OrdinacnyIndexHook.tsx`, `src/components/PillarPage.tsx`, `src/app/(marketing)/ordinacny-index/vzor/Content.tsx`, `public/logo/ordinacny-index_*`, `brand_guidelines.md`.

**Čo treba doplniť ručne**: overiť názov a logo na ÚPV SR (ochranná známka). Rozhodnúť o šírke menu, pozri „Pozor na“.

**Pozor na**: s dvoma kartami (Ordinačný index, Ordevia) sa v lište nezmestí tlačidlo Konzultácia pod približne 1780 px. Plné desktopové menu sa preto zobrazuje až od **1800 px** (predtým od 1340 px). Na bežných notebookoch (1366 až 1536 px) je hamburger menu a karty ostávajú viditeľné vedľa neho. Ak sa to nemá meniť, treba menu skrátiť (napr. zlúčiť Výsledky do O nás). Mení sa len `min-[1800px]` v `SiteHeader.tsx`.

## 2026-11-11 – Odkazy na Ordinačný index zo Správy majetku, Daní a Marketingu

**Čo sa zmenilo**: vložený blok `OrdinacnyIndexHook` pribudol pred výzvou na všetkých stránkach piliera Správa a ochrana majetku (prehľad, Architektúra majetku, Holdingová štruktúra, Nadačné a zverenecké schémy, Lifestyle Property, Právne služby, **Efektívna správa daní**) a na stránkach Pacienti a marketing (`/sluzby` a päť podstránok: Akvizícia, Web a SEO, Sociálne siete, Email marketing, Databáza pacientov). Komponent má varianty textu `default`, `majetok`, `dane`, `marketing` (texty sú v jednom poli `TEXTY` v `OrdinacnyIndexHook.tsx`). V `PillarPage.tsx` sa variant volí podľa adresy (`usePathname`), takže nové podstránky majetku ho dostanú automaticky.

**Prečo**: Ordinačný index je komplexný nástroj pre lekára a nie len vstup do jednej služby. Kto číta o daniach, majetku alebo marketingu, má vidieť, že všetko začína mapou celej ambulancie (rozhodnutie Viktora 11. 11. 2026). Zároveň to dáva stránke `/ordinacny-index/vzor` vnútorné odkazy z viacerých tém.

**Dotknuté súbory**: `src/components/OrdinacnyIndexHook.tsx`, `src/components/PillarPage.tsx`, `src/app/(marketing)/sluzby/Content.tsx` a `Content.tsx` v piatich podstránkach marketingu.

**Čo treba doplniť ručne**: nič. Stránky piliera Založenie a rast (Business partner) odkaz zatiaľ nemajú, lebo neboli v zadaní.

**Pozor na**: texty hooku nesmú sľubovať úsporu dane, výnos ani výsledok (len „preverí“, „zmapuje“). Na domovskej stránke sa `FINANCE_DISCLOSURE` neuvádza a hook ho neobsahuje, na stránkach majetku ho už nesie samotná stránka.

## 2026-11-11 – Služba dostala názov „Ordinačný index“ (predtým pracovne „Diagnóza“)

**Čo sa zmenilo**: úvodný audit ambulancie sa volá **Ordinačný index**. Stránka sa presunula z `/diagnoza/vzor` na `/ordinacny-index/vzor`, komponent `DiagnozaHook` je `OrdinacnyIndexHook`, FAQ je `ORDINACNY_INDEX_FAQ`, PDF je `public/Ordinacny_index_vzor_Mediconect.pdf`. Texty na stránke, v hooku, v `ROUTES` a v `llms.txt` sú prepísané (skloňovanie: Ordinačného indexu, Ordinačnom indexe, Ordinačným indexom). Implementačný plán ostáva názvom výstupu.

**Prečo**: služba potrebovala vlastný marketingový názov. Rozhodnutie Viktora 11. 11. 2026. Pôvodný návrh „ConectGram“ sa zamietol: pripomína preklep a koliduje s Ordevia Connect. Zmena adresy je bezpečná, lebo stránka ešte nebola zverejnená, takže netreba presmerovanie.

**Dotknuté súbory**: `src/app/(marketing)/ordinacny-index/vzor/*`, `src/components/OrdinacnyIndexHook.tsx`, `src/lib/seo.ts`, `src/app/llms.txt/route.ts`, `src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/konzultacia/Content.tsx`, `SEO.md`.

**Čo treba doplniť ručne**: overiť na ÚPV SR, či je názov „Ordinačný index“ voľný ako ochranná známka. Po zverejnení poslať novú adresu do Google Search Console.

**Pozor na**: v textoch o správe majetku (`sprava-a-ochrana-majetku`, `o-nas`) ostáva slovo „diagnóza“ ako všeobecná metafora („najprv diagnóza, potom odporúčanie“) – to je zámerne, nejde o názov služby. Nepísať tam „Ordinačný index“ bez rozhodnutia.

## 2026-11-11 – Vzorový výstup (Ordinačný index) na webe (`/ordinacny-index/vzor`) a vložený hook

**Čo sa zmenilo**: nová indexovateľná stránka `/diagnoza/vzor` – ukážka písomného výstupu Diagnózy na fiktívnej ambulancii „Klient A“: prstencový graf stavu a pruhy pilierov, farebná mapa dvanástich oblastí (filter zvýrazní stav, všetky oblasti zostávajú v HTML), sieť vzťahov v SVG (pre čítačky aj skrytá tabuľka), tri priority s mini-schémami, bublinová matica dopadu a náročnosti, šesť príležitostí s ikonami, časová os krokov, štyri karty „Kto čo rieši“ a výzva na `/konzultacia`. Stránka je zámerne vizuálna, nie tabuľková. Pribudli vysvetľujúce sekcie: čo je Diagnóza (4 kroky), čo sleduje (všetkých 14 častí dotazníka A–N, mapa oblastí prebudovaná na A–L podľa skutočného dotazníka), čo je výsledkom, ochrana údajov a mlčanlivosť (NDA) v šiestich kartách a jedenásť najčastejších obáv v rozbaľovačoch (`faq.ts`, aj ako `FAQPage` JSON-LD). PDF verzia na stiahnutie bez formulára: `public/Diagnoza_ambulancie_vzor_Mediconect.pdf`. Pribudol komponent `DiagnozaHook` (vložený blok s otázkou „Čo sa stane s ambulanciou, ak vy nebudete ordinovať tri mesiace?“) na domovskej stránke za sekciou Cesta lekára a na `/konzultacia` nad formulárom. Nový záznam `ROUTES["/diagnoza/vzor"]` a sekcia „Diagnóza ambulancie“ v `llms.txt`.

**Prečo**: Diagnóza je vstupný produkt, no lekár nevidel, čo za ňu dostane. Vzor na vlastnej adrese sa dá nájsť vo vyhľadávači, zdieľať a poslať pred prvým rozhovorom. Sekcie o NDA a obavách odstraňujú dôvod, prečo lekár dotazník nevyplní – majetok a firemné údaje sú citlivé. Hook je vložený blok, nie popup: popup lekári berú ako rušivý a na mobile ho Google penalizuje (interstitial). Obsah je celý v HTML (pravidlo „Obsah musí byť v HTML“), interaktivita je len doplnok.

**Dotknuté súbory**: `src/app/(marketing)/diagnoza/vzor/page.tsx`, `src/app/(marketing)/diagnoza/vzor/Content.tsx`, `src/app/(marketing)/diagnoza/vzor/faq.ts`, `src/components/DiagnozaHook.tsx`, `src/lib/seo.ts`, `src/app/llms.txt/route.ts`, `src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/konzultacia/Content.tsx`, `public/Diagnoza_ambulancie_vzor_Mediconect.pdf`. Fungovanie je opísané v `SEO.md` (Štruktúra stránok).

**Čo treba doplniť ručne**: schváliť cenu Diagnózy – zatiaľ sa nikde neuvádza. Po zverejnení poslať adresu do Google Search Console (kontrola URL → žiadosť o indexovanie).

**Pozor na**: (1) stránka obsahuje `FINANCE_DISCLOSURE`, `DiagnozaHook` ho nesmie obsahovať, lebo sa používa aj na domovskej stránke (rozhodnutie 13. 10. 2026). (2) Vzor nemá žiadne čísla v eurách ani percentá – „čísla bez merania“ na web nepatria. (3) O Ordevii je len overené: online objednávanie s potvrdením a pripomienkou e-mailom. SMS pripomienky ani prehľad kapacity sa nespomínajú. (4) Pri zmene obsahu vzoru treba obnoviť aj PDF (PDF aj prezentácia sú od 11. 11. 2026 zosúladené s názvom Ordinačný index a písmenami oblastí A–L). (5) Tvrdenia o NDA (prístup len konateľa, vrátenie do 30 dní, zmluvná pokuta bez uvedenej sumy) musia zodpovedať podpisovanej zmluve; pri jej zmene upraviť `faq.ts` a karty.

## 2026-11-11 – E-maily z webu: originálne logo namiesto vysádzaného nápisu

**Čo sa zmenilo**: hlavička všetkých HTML e-mailov z webu (dopyt, kontaktné okno, potvrdenie lekárovi) používa originálne logo – negatívny variant s „medical business partner“ na tmavomodrom pozadí `#041D2C`. Hlavička je na jednom mieste v `src/lib/email-hlavicka.ts`. Pribudol súbor `public/logo/mediconect_medical-business-partner_negat.png` (prevod SVG rovnakého názvu do PNG, 723 × 218 px, priehľadné pozadie).

**Prečo**: v e-mailoch bol nápis „MEDICONECT“ verzálkami v dvoch farbách, resp. tučné „mediconect“ – ani jedno nie je podľa brand manuálu (pripomienka 11. 11. 2026).

**Dotknuté súbory**: `src/lib/email-hlavicka.ts` (nový), `src/lib/potvrdenie.ts`, `src/app/api/dopyt/route.ts`, `src/app/api/contact/route.ts`, `public/logo/mediconect_medical-business-partner_negat.png` (nový).

**Čo treba doplniť ručne**: nič.

**Pozor na**: e-mailové programy SVG spoľahlivo nezobrazujú, preto PNG. Pri zmene loga treba vymeniť SVG aj PNG. Logo sa načítava z `www.mediconect.sk` – programy, ktoré blokujú obrázky, ukážu náhradný text „mediconect – medical business partner“.

## 2026-11-11 – Potvrdzovací e-mail lekárovi po dopyte a konzultácii

**Čo sa zmenilo**: po odoslaní dopytu (`/api/dopyt` – formuláre na `/kontakt` a `/sluzby`) a žiadosti o konzultáciu (`/api/konzultacia`) dostane odosielateľ e-mail „Váš dopyt sme prijali – Mediconect“: lehota odpovede (jeden pracovný deň), tri kroky, čo bude nasledovať, a telefón. Odpoveď na e-mail ide na `info@mediconect.sk`. Obsah je v `src/lib/potvrdenie.ts`. V hlavičke interných e-mailov je „MEDICAL BUSINESS PARTNER“ namiesto „MARKETING PRE ZDRAVOTNÍCTVO“.

**Prečo**: lekár po odoslaní videl len správu na stránke; po zavretí okna nemal doklad, že dopyt odišiel, ani kontakt. Rozhodnutie 11. 11. 2026.

**Dotknuté súbory**: `src/lib/potvrdenie.ts` (nový), `src/app/api/dopyt/route.ts`, `src/app/api/konzultacia/route.ts`, `src/app/api/contact/route.ts` (len hlavička).

**Čo treba doplniť ručne**: nič.

**Pozor na**: potvrdenie nesmie obsahovať nič z formulára (meno, správu) – formulár môže ktokoľvek vyplniť s cudzou adresou. Potvrdenie sa posiela až po e-maile tímu a zápise do CRM a jeho zlyhanie formulár nezhodí (chyba je v logu ako „Potvrdenie lekárovi neodišlo“).

## 2026-11-11 – Formuláre: kontrola, či notifikačný e-mail naozaj odišiel; CRM ako poistka

**Čo sa zmenilo**: `/api/dopyt`, `/api/contact` a `/api/konzultacia` čítajú výsledok `resend.emails.send` (`{ error }`) a chybu zapíšu do logu. Zápis do CRM prebehne vždy – aj keď e-mail zlyhá. Chybu návštevníkovi vrátia len vtedy, keď zlyhá e-mail aj CRM.

**Prečo**: knižnica Resend pri chybe nevyhadzuje výnimku, vracia `{ error }`. Kód výsledok nečítal, takže formulár hlásil úspech aj vtedy, keď e-mail neodišiel, a v logu nebolo nič. Testovací dopyt 11. 11. 2026 sa zapísal do CRM, ale notifikačný e-mail v účte Resend nie je. Pri výnimke navyše `/api/dopyt` a `/api/contact` skončili chybou 500 ešte pred zápisom do CRM, takže dopyt by sa stratil celý.

**Dotknuté súbory**: `src/app/api/dopyt/route.ts`, `src/app/api/contact/route.ts`, `src/app/api/konzultacia/route.ts`.

**Čo treba doplniť ručne**: po nasadení poslať testovací dopyt a v logu Vercelu prečítať riadok „Resend odmietol e-mail“ – ukáže príčinu (neplatný kľúč `RESEND_API_KEY`, neoverená doména a pod.).

**Pozor na**: do logu ide len názov a text chyby z Resendu, nikdy údaje z formulára.

## 2026-11-11 – Dopytový formulár na dva kroky; oprava: formulár na /kontakt sa neodosielal

**Čo sa zmenilo**:
- **Oprava**: formulár na `/kontakt` odosielal na `/api/kontakt`, ktorá v projekte neexistuje (odpoveď 404, návštevník videl „Odoslanie sa nepodarilo“). Teraz odosiela na `/api/dopyt`. Podľa histórie kódu bola chybná adresa vo formulári od 8. 9. 2026.
- **Dva kroky** (`MediconectForm.tsx`, rozhodnutie 11. 11. 2026): povinné sú len etapa, čo riešite, meno, e-mail a súhlas (telefón je nepovinný). Zariadenie, súčasný stav, služby, rozpočet a správa sú v zbalenej časti „Doplniť podrobnosti (nepovinné)“ – `<details>`, polia ostávajú v HTML a odošlú sa, ak sú vyplnené. Typ subjektu a názov zariadenia už nie sú povinné.
- Na mobile má formulár asi 1 440 px namiesto 2 739 px.
- `/api/dopyt`: ak typ subjektu chýba, zapíše sa „Zamestnaný lekár“ (etapa zamestnanec) alebo „Neuvedené“; predmet e-mailu použije meno, ak chýba názov zariadenia.
- Udalosť merania určuje vlastnosť `udalost` (`/kontakt` posiela `kontakt_odoslany`), nie adresa; pribudol údaj `podrobnosti: ano/nie`.

**Prečo**: audit webu (11. 11. 2026) – okolo 20 polí odrádza a formulár hovoril len o marketingu. Pri prestavbe sa ukázalo, že formulár na `/kontakt` dopyty vôbec neodosielal.

**Dotknuté súbory**: `src/components/MediconectForm.tsx`, `src/app/(marketing)/kontakt/Content.tsx`, `src/app/api/dopyt/route.ts`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: formulár používa `/sluzby#dopyt` aj `/kontakt` – zmena platí pre oba. Pri novom formulári vždy over, že cieľová adresa `/api/...` existuje (odpoveď 405 na GET = existuje, 404 = neexistuje).
## 2026-11-11 – Audit webu: položka „Domov“ v mobilnom menu a sľub termínu pri akvizícii

**Čo sa zmenilo**:
- **Mobilné menu** (`SiteHeader.tsx`): panel má horné odsadenie `pt-28` (112 px) namiesto `pt-20` (80 px).
- **Akvizícia a výkonnostný marketing**: text karty „Rýchly nástup“ je „Kampaň spúšťame po úvodnom audite. Každý mesiac vidíte, koľko objednávok priniesla.“ namiesto „Prví noví pacienti už v priebehu 4-8 týždňov od spustenia.“

**Prečo**: kontrola živého webu po balíku A (11. 11. 2026). Hlavička má na mobile výšku asi 95 px, takže prvá položka menu „Domov“ bola spolovice schovaná pod ňou. Sľub „prví pacienti do 4–8 týždňov“ nie je podložený meraním (nález auditu č. 3: tvrdenia presahujú dôkazy); nový text popisuje postup, nie výsledok.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `src/app/(marketing)/sluzby/akvizicia-a-vykonnostny-marketing/Content.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: odpoveď vo FAQ (`sluzby/faq.ts`) ďalej uvádza „zvyčajne do 4–8 týždňov“ pri prvých merateľných výsledkoch (návštevnosť a dopyty) – je formulovaná opatrne a ponechaná. Ak sa zmení výška hlavičky, treba upraviť aj odsadenie panela.

## 2026-11-11 – Blog zubné ambulancie: opravy z pripomienkovania (interval prevencie, vzor pripomienky, FAQ)

**Čo sa zmenilo** (`content/blog/marketing-v-zubnej-ambulancii.mdx`):
- **Vecná oprava**: interval preventívnej zubnej prehliadky – dospelí raz ročne, deti dvakrát ročne, tehotné dvakrát počas tehotenstva (predtým chybne „prečo dvakrát ročne“).
- Vzor servisnej pripomienky bez pevného „päť mesiacov“ (neutrálne „blíži sa termín“).
- „Pacient, ktorý sa vráti, nestojí nič“ → „nestojí takmer nič“; e-mail je „najosobnejší kanál“, nie „jediný, kde ste sami“.
- Citát majiteľa ambulancie v úvode (`<Quote>`) a rozlíšenie ambulancie s voľnými termínmi vs. s čakacou listinou.
- Súhlas: „nič bez právneho základu a bez možnosti odhlásenia“, servisná a marketingová správa majú iný účel.
- Meranie: otvorenie e-mailu je orientačné, rozhodujú rezervácie a absolvované prehliadky.
- Silnejšia záverečná výzva (čo klient na konzultácii dostane).
- Tri časté otázky vo `faq:` → FAQPage schema pre Google.

**Prečo**: externé pripomienkovanie 11. 11. 2026 našlo vecnú chybu v intervale prevencie a niekoľko príliš absolútnych tvrdení. Zamietnuté (rozhodnutie Viktora): prípadová štúdia z všeobecnej ambulancie v článku pre zubárov, nový H1/SEO titulok, nahradenie formulácie „digitálna sestra, ktorá robí triáž“ (brandová formulácia z brožúry).

**Dotknuté súbory**: `content/blog/marketing-v-zubnej-ambulancii.mdx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

## 2026-11-11 – Audit webu, balík A: nové menu podľa pilierov, nový úvod, opravy textov a techniky

**Čo sa zmenilo**:
- **Menu** (`SiteHeader.tsx`, rozhodnutie 11. 11. 2026): 4 piliere ▾ | Výsledky | O nás ▾ | Ordevia | Konzultácia. Piliere majú slovenské názvy „Založenie a rast praxe“ (predtým Business partner) a „Pacienti a marketing“ (predtým Healthcare marketing); adresy sa nemenia. Blog a MyMedical sú v rozbaľovacom menu „O nás“. „Akvizícia“ a „Výkonnostný marketing“ sú jedna položka (viedli na tú istú adresu). Na mobile sú sekcie zbalené cez `<details>` (odkazy ostávajú v HTML), Ordevia je v paneli len ako prihlásenie pre pacientov. Konzultácia je odkaz na `/konzultacia`, nie tlačidlo s udalosťou. Rovnaké názvy pilierov sú v `PILLARS` (`ServicesNebula.tsx`) a v pätičke.
- **Úvod domovskej stránky** (`HomeContent.tsx`, rozhodnutie 11. 11. 2026): nadtitul „Partner lekára v každej fáze kariéry“, nadpis „Vy liečite. O prax, pacientov a majetok sa postaráme my.“, podnadpis „Jeden partner pre lekára od atestácie po odovzdanie praxe. Začíname diagnózou vašej situácie, nie ponukou.“ Štítky pilierov sú pod výzvami, aby bol na mobile nadpis prvý.
- **Stránka 404** po slovensky s hlavičkou, pätičkou a odkazmi (`src/app/not-found.tsx`).
- **Jedna H1 na stránku**: nadpis vo formulári dopytu je `h2` (`MediconectForm.tsx`) – týka sa `/sluzby` a `/kontakt`.
- **Nadpis „Vaša prax si zaslúži…“**: prvé slovo je v HTML hneď, nie až po spustení animácie (`TypewriterText.tsx`).
- **Lehota odpovede** je všade „do jedného pracovného dňa“ (formulár dopytu, `/kontakt`, `/dakujeme`).
- **Tvrdenia**: odstránený blok „100 % transparentné výsledky“ z formulára dopytu; panel prípadovej štúdie má popis „Jedna e-mailová kampaň · 1 618 pacientov“ namiesto „Posledných 30 dní“; `/vysledky` a popis stránky Email marketing uvádzajú jednu kampaň (71 % otvorení, +42 % rezervácií) namiesto všeobecných tvrdení.
- **Preklepy**: „Budem sa vnucovať ľuďom“, „každého investovaného eura“.
- **Písma**: prednačítava sa `stolzl_regular.woff2` a `stolzl_bold.woff2` (predtým OTF, hoci CSS používa woff2 – písmo sa sťahovalo dvakrát).
- **Cookie lišta**: na mobile nízky pás (asi 110 px namiesto 464 px) s tromi tlačidlami v rade; plávajúca ikona cookies je odstránená, nastavenia sa otvárajú z pätičky.
- **Bezpečnostné hlavičky** v `next.config.mjs`: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy.
- **Prístupnosť**: odkaz „Preskočiť na obsah“ (`layout.tsx`, cieľ `#obsah`); malé tyrkysové štítky na svetlom pozadí majú tmavší odtieň `#1F6F78` (kontrast 5,0:1 namiesto 2,3:1).
- **Schéma**: adresa loga bez medzery (`Logo%20final.png`).

**Prečo**: nálezy 360° auditu webu z 11. 11. 2026 (jednotný plán v projekte, balík A a rozhodnutia B1, B2). Menu malo vyše 30 odkazov rozbalených naraz a anglické názvy pilierov; úvod pomenúval rolu, nie prínos; tvrdenia presahovali dôkazy.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `src/app/(marketing)/HomeContent.tsx`, `src/app/not-found.tsx`, `src/components/MediconectForm.tsx`, `src/components/CookieConsent.tsx`, `src/components/TypewriterText.tsx`, `src/components/CaseStudyDashboard.tsx`, `src/components/ServicesNebula.tsx`, `src/components/ServicesCards.tsx`, `src/components/SiteFooter.tsx`, `src/app/layout.tsx`, `src/app/(marketing)/layout.tsx`, `next.config.mjs`, `src/lib/seo.ts`, stránky `/kontakt`, `/vysledky`, `/dakujeme`, akvizícia.

**Čo treba doplniť ručne**: nič.

**Pozor na**:
- Content-Security-Policy nie je nasadená zámerne – web má inline skripty (JSON-LD, Next.js); treba ju najprv overiť v režime report-only.
- Dlhé titulky stránok (nad 70 znakov) sa tu nemenili – rieši ich pondelkový SEO prehľad so schválením.
- Posun rozloženia úvodnej koláže (CLS 0,214 z auditu) sa lokálne nepotvrdil (0,003); po oprave prednačítania písiem ho treba znova zmerať na živom webe.
- Titulky stránok a drobčeky ďalej používajú „Business partner“ a „Healthcare marketing“ (`src/lib/seo.ts`); premenované sú len menu, štítky pilierov a pätička.

## 2026-11-11 – Oprava: formulár na /konzultacia bol bez štýlov

**Čo sa zmenilo**: `KonzultaciaFormular` je obalený kartou `.mc-card` a vykresľuje `<Styles />` z `MediconectForm` (funkcia `Styles` je teraz exportovaná). Doplnené štýly pre voľby (radio, súhlas) a odsadenie polí v karte konzultácie (`.mc-card--konzultacia`).

**Prečo**: formulár používal triedy `mc-body`, `mc-label`, `mc-submit`, ktoré definuje len `<Styles />` vnútri `MediconectForm` a ktoré platia len v `.mc-card`. Na `/konzultacia` sa tieto štýly nenačítali – polia nemali rám ani pozadie (výška 24 px) a tlačidlo vyzeralo ako text. Na túto stránku vedie tlačidlo v hlavičke aj záverečná výzva domovskej stránky (nález auditu z 11. 11. 2026, problém č. 1).

**Dotknuté súbory**: `src/components/KonzultaciaFormular.tsx`, `src/components/MediconectForm.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: triedy `mc-*` fungujú len vnútri `.mc-card` spolu s `<Styles />`. Nový formulár, ktorý ich použije, musí mať oboje.

## 2026-11-11 – Blog: SEO titulok pre článok o zubných ambulanciách, pole `seoTitle`, interný odkaz zo Služieb

**Čo sa zmenilo**:
- Články majú voliteľné pole `seoTitle` vo frontmatteri: ide do `<title>`, Open Graph, sitemapy a llms.txt; nadpis H1, drobčeky a karty ďalej používajú `title`. (`src/lib/blog.ts`, `blog/[slug]/page.tsx`.)
- Článok `marketing-v-zubnej-ambulancii`: `seoTitle` „Marketing pre zubné ambulancie: prečo sa pacienti nevracajú a ako to zmeniť“, popis začína frázou „Marketing pre zubné ambulancie“, nadpis sekcie o kanáloch obsahuje tú istú frázu. H1 ostal „Vaša zubná ambulancia platí za pacientov, ktorých už má“.
- Stránka Služby (`/sluzby`) má nad odkazom na Business partner kartu „Marketing pre zubné ambulancie“ s odkazom na článok.
- Zmazané nepoužívané obrázky `cesta-pacienta.webp`, `co-merat.webp`, `kanaly.webp` (súhlas 11. 11. 2026).

**Prečo**: fráza „marketing pre zubné ambulancie“ nebola v titulku, popise ani nadpisoch, len v URL. V slovenskom vyhľadávaní na ňu dnes nevyhráva nikto silný (len strojové preklady), takže článok má šancu, ak frázu obsahuje a vedie naň interný odkaz. Čitateľský nadpis chceme zachovať, preto samostatné pole pre vyhľadávač.

**Dotknuté súbory**: `src/lib/blog.ts`, `src/app/(marketing)/blog/[slug]/page.tsx`, `content/blog/marketing-v-zubnej-ambulancii.mdx`, `src/app/(marketing)/sluzby/Content.tsx`, `BLOG.md`, `public/images/blog/marketing-v-zubnej-ambulancii/`.

**Čo treba doplniť ručne**: nič. Samostatná stránka služby „Marketing pre zubné ambulancie“ je odložená (rozhodnutie 11. 11. 2026: neskôr).

## 2026-11-11 – Blog: prepísaný článok pre zubné ambulancie, interaktívny audit a oprava vlastností MDX komponentov

**Čo sa zmenilo**:
- Článok `marketing-v-zubnej-ambulancii` je prepísaný nanovo: nová téza („ambulancia platí za pacientov, ktorých už má“), interaktívny samo-audit (5 otázok Viem/Neviem s vyhodnotením), tabuľka „dve ambulancie“, tabuľka štyroch kanálov (web, platená reklama, sociálne siete, e-mail) podľa brožúry Mediconect, vzor servisnej pripomienky, ukážka edukačného e-mailu ako obrázok a 30-dňový plán. Nový titulok, popis a cover.
- Nový komponent `AuditCheck` (`src/components/blog/AuditCheck.tsx`, client) zaregistrovaný v `mdxComponents`. Otázky a texty sú vždy v DOM, stav sa drží len v prehliadači.
- **Oprava**: `compileMDX` v `blog/[slug]/page.tsx` má `blockJS: false`. `next-mdx-remote` 6 inak potichu odstráni každú vlastnosť komponentu zapísanú v `{…}` – doteraz tak **všetky články strácali `width`/`height` obrázkov** (poskakovanie stránky pri načítaní) a nefungovali `items={[…]}`/`questions={[…]}`. Nebezpečné volania ďalej blokuje `blockDangerousJS`.
- Nové obrázky v `public/images/blog/marketing-v-zubnej-ambulancii/`: `pacientov-mate-terminy-nie.webp`, `styri-kanaly.webp`, `30-dni.webp`, `edukacny-mail.webp`. Staršie `cesta-pacienta.webp`, `co-merat.webp`, `kanaly.webp` už článok nepoužíva (ponechané, nemažú sa bez súhlasu).

**Prečo**: pôvodná verzia bola všeobecná, bez vlastného názoru a bez bodu záujmu; chýbali kanály web/reklama/siete. Čísla z kampane pre všeobecnú ambulanciu sa v článku pre zubárov nepoužívajú (rozhodnutie 11. 11. 2026). Pri vkladaní prvkov s poľom v props sa odhalila chyba v `next-mdx-remote`, ktorá sa týkala všetkých článkov.

**Dotknuté súbory**: `content/blog/marketing-v-zubnej-ambulancii.mdx`, `src/components/blog/AuditCheck.tsx`, `src/components/blog/MdxComponents.tsx`, `src/app/(marketing)/blog/[slug]/page.tsx`, `public/images/blog/marketing-v-zubnej-ambulancii/*`, `BLOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: v článkoch sú teraz props v `{…}` naozaj živé – do MDX nepatrí nič z neoverených zdrojov. Na svetlom pozadí je `text-white` tmavý; pre biely text na tmavom tlačidle použiť `text-[#ffffff]` (v `AuditCheck`).

## 2026-11-11 – Ordevia: titulok stránky na objednávanie

**Čo sa zmenilo**: titulok stránky `/sluzby/webova-aplikacia-ordevia` sa zmenil z „Ordevia Connect – objednávanie a aplikácia pre pacientov“ na „Online objednávanie pre ambulanciu – Ordevia Connect“. URL ani názov v menu sa nezmenili.

**Prečo**: hľadania ľudí sú skôr na „online objednávanie pre ambulanciu“ než na názov produktu. Názov „Ordevia“ nemá v Search Console žiadny dopyt. Titulok tak ponúka, čo stránka rieši.

**Dotknuté súbory**: `src/lib/seo.ts`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: titulok sa mení len v metadátach (SEO). Ak sa zmení aj H1 na stránke, je to samostatný krok.
## 2026-11-11 – SEO: kratší titulok a popis článku „Marketing v zdravotníctve“

**Čo sa zmenilo:** článok `content/blog/marketing-v-zdravotnictve.mdx` má kratší titulok (58 znakov namiesto 84) a meta popis (140 znakov namiesto 186). Titulok je zároveň H1 článku.

**Prečo:** prvá úprava zo „SEO autopilota“ (Viktor 11. 11. 2026). Search Console v CRM ukázala, že web je na výraz „marketing v zdravotníctve“ okolo 6. miesta s 10 zobrazeniami a 0 kliknutiami; článok má za 18 dní 26 zobrazení, priemerne 5. pozíciu a 1 kliknutie. Pôvodný titulok aj popis Google vo výsledkoch orezával, takže hlavný prínos článku nebolo vidieť. Kratšia verzia drží kľúčový výraz na začiatku a vojde sa celá.

**Dotknuté súbory:** `content/blog/marketing-v-zdravotnictve.mdx`.

**Ako vyhodnotiť:** o 3–4 týždne porovnať v CRM (záložka Web → Google vyhľadávanie) CTR a kliky výrazu „marketing v zdravotníctve“ a stránky `/blog/marketing-v-zdravotnictve`.

**Pozor na:** slug ani URL sa nemenia; zmena nemá vplyv na odkazy.
## 2026-11-11 – Blog: Marketing v zubnej ambulancii (koncept)

**Čo sa zmenilo**: nový článok `content/blog/marketing-v-zubnej-ambulancii.mdx` pre zubné ambulancie. Téma: databáza pacientov, súhlasy, servisné pripomienky recallu a edukácia. Článok je označený `draft: true`, takže sa na produkcii nezobrazí.

**Prečo**: zubné ambulancie nemajú na webe obsah, ktorý by oslovoval existujúcu databázu pacientov. Článok stavia na prípade z kampane (Klient A) a na pravidlách súhlasov, aby bol obsah použiteľný bez rizika.

**Dotknuté súbory**: `content/blog/marketing-v-zubnej-ambulancii.mdx`, `CHANGELOG.md`.

**Čo treba doplniť ručne**: právna kontrola reklamy zdravotníckych služieb a e-mailového marketingu. Po kontrole zmeniť `draft: false`. Súhlas Klienta A s uvedením prípadu.

**Pozor na**: štatistiky z interných materiálov bez zdroja sa do článku nedali. Čísla v článku pochádzajú len z vlastnej kampane a majú `<Source>`.

## 2026-11-02 – Karty procesu na úvode: 02 Audit a 03 Strategický plán

**Čo sa zmenilo**: v sekcii „Ako spolupracujeme“ na homepage sa karta 02 premenovala
z „Diagnóza“ na „Audit“ a karta 03 z „Implementačný plán“ na „Strategický plán“. Texty kariet sa
upravili tak, aby sa nezopakovali názvy (karta 02 už nehovorí o „audite“ v texte, karta 03
nehovorí o „strategickom pláne“).

**Prečo**: názvy kariet mali zodpovedať dokumentom, ktoré klient dostane: audit a strategický
plán. Pôvodný názov „Implementačný plán“ je zdravotnícky termín, ktorý pri poradenskej službe
pre lekárov nesedí.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: názvy kariet sú v poli `items` v `HomeContent.tsx`. Ak sa zmení poradie, zmení sa aj číslovanie.

## 2026-11-01 – Späť rámik „Poradie je dôležité“ v článku Marketing v zdravotníctve

**Čo sa zmenilo**: medzi tabuľku krokov a tabuľku obáv lekárov sa vrátil rámik
„Poradie je dôležité“ (komponent `Callout`, typ tip). Nahradil textový odsek, ktorý bol
na mieste od commitu `055a360`.

**Prečo**: zadanie bolo vrátiť rámik. Odsek medzi tabuľkami ostal, lebo bol pôvodne
pridaný len ako dočasné oddelenie tabuliek.

**Dotknuté súbory**: `content/blog/marketing-v-zdravotnictve.mdx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: text rámika je iný než pôvodný odsek. Obsah sa nezhoduje s textom odseku.

## 2026-11-01 – Štítky oblastí na úvode zodpovedajú štyrom piliérom

**Čo sa zmenilo**: tri štítky pod úvodným nadpisom na homepage boli „Business partner“,
„Healthcare marketing“, „Správa majetku“. Teraz sa generujú zo zoznamu `PILLARS`
(`src/components/ServicesNebula.tsx`), takže zobrazujú presne štyri oblasti rovnakými
názvami ako karty nižšie: Business partner, Healthcare marketing, Automatizácie a AI,
Správa a ochrana majetku.

**Prečo**: na úvode boli dve rozdielne mapy ponuky (tri štítky vs. štyri karty). Návštevník
si z nich ťažko skladal, čo všetko MediConect rieši. Zmena nemení žiadny text v kartách.

**Dotknuté súbory**: `src/app/(marketing)/HomeContent.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: štítky sa odvodzujú z `PILLARS`. Zmena názvu oblasti tam sa teda prenesie aj na úvod.
## 2026-11-01 – Logo myLife na svetlom pozadí má tmavú dlaždicu

**Čo sa zmenilo**: v sekcii „V spolupráci so spoločnosťou MyLife Slovensko a.s.“ na stránke
Správa a ochrana majetku je logo myLife v tmavomodrej dlaždici (`#041D2C`) so zaoblením.

**Prečo**: logo má krémovú farbu (`#FFEECF`) určenú na tmavé pozadie. Na bielej karte bolo
takmer nečitateľné. Farbu loga sme nemenili, aby zostalo vo verzii, ktorú partner schválil.

**Dotknuté súbory**: `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: logo sa nesmie prefarbiť ani dať na svetlé pozadie bez dlaždice. Zmenu schvaľuje partner.

## 2026-11-01 – Odkazy späť z Healthcare marketing a Automatizácií na Business partner

**Čo sa zmenilo**: na stránkach Healthcare marketing (`/sluzby`) a Automatizácie a AI
(`/sluzby/crm-a-automatizacie`) pribudol pred CTA blokom odkaz „Pre ambulancie od štartu:
Business partner“ na `/business-partner`.

**Prečo**: z analýzy odkazov vyšlo, že tieto dve stránky nemali žiadny odkaz do oblastí
Business partner (0 odkazov), kým Business partner odkazuje na marketing a automatizácie
(po 3 odkazoch). Návštevník, ktorý príde z marketingu, sa tak nemal ako dostať k celému
partnerstvu. Odkaz je jeden na stránku, bez zásahu do dizajnu ostatných sekcií.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/Content.tsx`,
`src/app/(marketing)/sluzby/crm-a-automatizacie/Content.tsx`.

**Čo treba doplniť ručne**: nič.

**Pozor na**: text odkazu je potrebné zachovať v súlade s ponukou Business partner, ak sa
zmení názov oblasti.

## 2026-11-01 – Reálne snímky z ukážky Ordevia Connect

**Čo sa zmenilo**: na stránke Ordevia Connect pribudla sekcia „Takto vyzerá –
ukážka pre pacienta" s piatimi snímkami obrazoviek (Domov, Moja cesta,
Ambulancie, Objednať, Návštevy) zachytenými z verejnej ukážky
`connect-demo.ordevia.sk`. Sekcia je v komponente `Content.tsx` (konštanta
`connectScreens`), obrázky v `public/images/ordevia/connect/`.

**Čo sa zmenilo (doplnenie)**: popisky CRM telefónov na stránke Ordevia Connect
sú teraz jasne označené ako ilustrácie s fiktívnymi údajmi, nie snímky z aplikácie.
Súbor: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`.

**Prečo**: Viktor – snímky nemajú byť ilustrácie, ale reálny vzhľad aplikácie.
Ukážka je statická, bez prihlásenia a s fiktívnou klinikou (Poliklinika Lipa),
takže snímky neobsahujú reálne údaje.

**Dotknuté súbory**: `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`,
`public/images/ordevia/connect/*.png` (5 súborov, 780 × 1328 px).

**Čo treba doplniť ručne**: pri zmene vzhľadu ukážky znovu nasnímať a nahradiť
súbory v `public/images/ordevia/connect/` (rozmer zostáva 780 × 1328).

**Pozor na**: snímky sú z 390 px mobilného zobrazenia a obsahujú bannerové
označenie „DEMO" a tlačidlo „Obnoviť ukážku" – je to zámer, nie chyba.
## 2026-11-01 – Článok „Marketing v zdravotníctve“: jazykové úpravy

**Čo sa zmenilo**: príklad zamietnutej reklamy „Trápia vás bolesti chrbta?“
nahradený „Trápi vás búšenie srdca?“ (sedí k príkladu kardiologickej
ambulancie), doplnená čiarka „e-mail, to sú zatvorené dvere v ambulancii“.

**Prečo**: Viktorove pripomienky po zverejnení.

**Dotknuté súbory**: `content/blog/marketing-v-zdravotnictve.mdx`.

## 2026-11-01 – Článok „Marketing v zdravotníctve“ (blog + zdieľanie na LinkedIn)

**Čo sa zmenilo**: nový článok `/blog/marketing-v-zdravotnictve` (formát otázka,
kategória Akvizícia, autor PhDr. Víťazoslav Struhár – výnimka z pravidla „autor je Tomáš Kuchta“ v BLOG.md na Viktorov pokyn 1. 11. 2026, článok zdieľa na svojom LinkedIn) s FAQ, zdrojmi pri každom pravidle
a vlastným náhľadovým obrázkom 1200 × 630 px, aby pri zdieľaní na LinkedIn
neukazoval všeobecný obrázok blogu.

**Prečo**: mesačná kontrola Search Console (1. 11. 2026) – dopyty „marketing
v zdravotníctve“ (pozícia ~16) a „marketing pre zdravotníctvo“ (~10) majú
zobrazenia, ale web na ne nemá samostatnú stránku. Viktor článok schválil
a chce ho zdieľať aj na LinkedIn.

Po Viktorovom pokyne článok preberá texty a hooky z firemnej brožúry
(„prvá vyšetrovacia miestnosť pacienta“, „pekné príspevky neliečia“, tabuľka
kanálov, kartotéka vs. databáza, megafón vs. zatvorené dvere, tabuľka
„obava lekára → skutočná hodnota“). **Zámerne neprevzaté:** percentá
z brožúry bez uvedeného zdroja (84 %, 71 %, 72 %, 99 %, 42 € a ďalšie –
pravidlo BLOG.md „každé číslo má zdroj“) a affiliate/cashback pre lekárov
(rozpor s etickým kódexom a tónom článku).

**Dotknuté súbory**: `content/blog/marketing-v-zdravotnictve.mdx`,
`public/images/blog/marketing-v-zdravotnictve/cover.webp`, `BLOG.md`.

**Pozor na**: právne pravidlá v článku (etický kódex – príloha č. 4 zákona
578/2004, § 8 ods. 4 zákona o reklame, čl. 9 GDPR, § 116 zákona 452/2021)
sú zhrnutie, nie právne poradenstvo – článok to uvádza. Pri zmene zákona
treba článok aktualizovať (pole `updated`).

## 2026-10-31 – Výraznejšie ikony v kartách

**Čo sa zmenilo**: ikony v kartách „Dnešná realita" (Ordevia) a v kartách
výkonnostného marketingu sú navy dlaždice 56 px so svetlotyrkysovou ikonou 28 px
a tieňom; poradové čísla v kartách Ordevie sú tyrkysové (predtým takmer
neviditeľné `text-white/5`).

**Prečo**: Viktor – ikony boli drobné obrysy bez váhy.

**Pozor na**: rovnaký vzor (dlaždica `bg-[#0A2B40]` + `text-[#88D5DB]`) použiť
pri každej novej karte s ikonou.

**Dotknuté súbory**: `sluzby/webova-aplikacia-ordevia/Content.tsx`,
`sluzby/akvizicia-a-vykonnostny-marketing/Content.tsx`.

## 2026-10-31 – Odkaz na ukážku CRM Ordevia pod schémou automatizácie

**Čo sa zmenilo**: stránka CRM a automatizácie má pod schémou „Automatizácia,
ktorá pracuje za vás" tlačidlo „Vyžiadať prístup do ukážky CRM Ordevia"
(`ORDEVIA.demoUrl`, nové okno), odkaz „Viac o Ordevii" a poznámku, že ukážka
beží na fiktívnej klinike. `FlowDiagram` má nový voliteľný slot `children`.

**Prečo**: Viktor – schéma automatizácie je presne miesto, kde si klinika
chce CRM pozrieť naživo. Tvrdenia zodpovedajú `ORDEVIA.md` (hlavná výzva =
žiadosť o prístup, fiktívna klinika).

**Dotknuté súbory**: `src/components/FlowDiagram.tsx`,
`src/app/(marketing)/sluzby/crm-a-automatizacie/Content.tsx`, `ORDEVIA.md`.

## 2026-10-31 – Oprava: fotky v kartách „Ako prebieha spolupráca"

**Čo sa zmenilo**: `MarketingProcess` (Healthcare marketing) – karta je tmavý
blok `mc-dark` ako na domovskej, fotka na 70 % so tmavým prechodom.

**Prečo**: Viktor – „kde je foto?". Biela plocha `.glass` zakrývala fotku
s 20 % priehľadnosťou a prekrytím (`mix-blend-overlay`), takže zmizla.

**Pozor na**: každá karta s fotkou v pozadí musí byť `mc-dark` (nie `.glass`).

**Dotknuté súbory**: `src/components/MarketingProcess.tsx`.

## 2026-10-31 – CTA tlačidlo v tyrkyse a opravené karty oblastí

**Čo sa zmenilo**
- `MagicalButton`: tyrkysová výplň `#4CADB6` s navy textom, hover svetlý tyrkys
  `#88D5DB`, jemný tyrkysový tieň. Pôvodne bolo navy (pôsobilo ako čierne).
- `CTABanner`: odstránená dvojitá šípka (šípku pridáva už samotné tlačidlo).
- `AreaGrid`: text karty sa už neťahá cez fotku (`-mt-10` bol určený pre tmavý
  prechod), fotka je bez bieleho závoja, ikona navy dlaždica so svetlým symbolom.

**Prečo**: Viktor – CTA pôsobilo čierne a karty boli „zrezané".

**Dotknuté súbory**: `src/components/MagicalButton.tsx`, `CTABanner.tsx`, `AreaGrid.tsx`.

## 2026-10-31 – Tmavé bloky o stupeň svetlejšie (navy #0A2B40)

**Čo sa zmenilo**: pozadie `.mc-dark` (hlavička, pätička, mobilný panel, karty
procesu) z `#041D2C` na `#0A2B40`; hlavička a pätička majú namerane rovnakú farbu.

**Prečo**: Viktor – hlavička pôsobila ako čierna. Brandová `#041D2C` zostáva
pre tlačidlá a text; do brand manuálu treba doplniť „navy pre veľké plochy".

**Dotknuté súbory**: `src/app/globals.css`, `src/components/SiteHeader.tsx`.

## 2026-10-31 – Pozadie stránky: studená svetlá šeď

**Čo sa zmenilo**: `--mc-bg` z teplej bielej `#FAFAF8` na studenú svetlú šeď
`#ECEEF0` (`src/app/redesign-tokens.css`). Mení sa pozadie celého webu.

**Prečo**: Viktor – inšpirácia Avicenna Concierge: biele karty sa na šedom
podklade zreteľne oddelia a stránka nepôsobí „prázdno".

**Pozor na**: `--mc-gray-light` (`#F2F2F2`, pruhy sekcií) je teraz svetlejší
než pozadie; ak by pruhy rušili, zosilniť ich o stupeň.

## 2026-10-31 – Hlavička na tmavom navy podklade (ako pätička)

**Čo sa zmenilo**: lišta `SiteHeader` má triedu `mc-dark` a navy pozadie
`#041D2C`, negatívne logo, svetlé odkazy, aktívna položka a tlačidlo
Konzultácia v tyrkyse. Podmenu ostáva biele s tmavým textom; mobilný panel je
tiež navy.

**Prečo**: Viktor – hlavička aj pätička v rovnakej tmavej farbe pôsobia
konzistentne a prémiovo; logo vtáčika sa na navy nestráca.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`.

**Pozor na**: s hlavičkou sú na stránke dva tmavé bloky stále mimo limitu
„max. 2" len tam, kde je navyše aj tmavý blok obsahu (napr. karty procesu na
domovskej).

## 2026-10-31 – Rozbaľovacie menu: plná plocha a kontrast

**Čo sa zmenilo**: panel podmenu v hlavičke je plne biely (bez priesvitnosti
a rozmazania), s tyrkysovým pásikom hore a hlbokým tieňom; položky navy
`font-medium` 15 px, hover jemná tyrkysová plocha, tlačidlo DOPYT navy.
`.glass-strong` je v `globals.css` teraz nepriesvitné (týka sa aj cookie lišty
a modálov).

**Prečo**: Viktor – položky menu boli bledošedé a cez panel presvitalo pozadie.

**Dotknuté súbory**: `src/components/SiteHeader.tsx`, `src/app/globals.css`.

## 2026-10-31 – Prémiový povrch kariet a vyšší kontrast (redizajn, 2. kolo)

**Čo sa zmenilo**

- **Karty `.glass`**: biela plocha, vlasová linka, vrstvený mäkký tieň, tyrkysový
  pásik na hornom okraji (na hover navy), nadvihnutie o 3 px.
- **Ikony v kartách**: dlaždica `bg-teal/10` je teraz navy so svetlotyrkysovou
  ikonou, poradové číslo tyrkysové `#3C97A3`.
- **Čitateľnosť**: vedľajší text v kartách a mapovanie `text-white/NN` stmavené
  (`#3F4B54`, `#1C262E`), telo písma 400, nadpisy h3 400, zaoblenie 8/10/14 px.

**Prečo**: Viktor – karty (napr. Hodnoty 5I na O nás) pôsobili nevýrazne
a web nemal prémiový dojem; malé písmo na svetlom podklade zanikalo.

**Dotknuté súbory**: `src/app/globals.css`, `src/app/redesign-tokens.css`.

**Pozor na**: `.glass` je nevrstvené CSS, preto prebíja Tailwind utility
(napr. `shadow-*`, `rounded-*`) na elemente s touto triedou.

## 2026-10-31 – Svetlý redizajn „Klinická elegancia“ (náhľad na schválenie)

**Čo sa zmenilo**

- **Celý web prešiel z tmavej na svetlú paletu.** Pozadie teplá biela
  `#FAFAF8`, text `#0C141A`, vedľajší text `#5A6670`, autorita a tlačidlá
  navy `#041D2C`, tyrkys `#4CADB6` len ako akcent (nadtitul sekcie, aktívny
  stav, ikona). Žiadne gradienty, žiara, tiene ani mriežka v pozadí.
  Zaoblenie tlačidiel a kariet max. 4 px.
- **Technicky je to prehod hodnôt tokenov, nie prepis komponentov**
  (`src/app/globals.css`, blok `@theme`): `white → atrament`, `teal → navy`,
  `navy-* → svetlé plochy`, `gray → tlmený text`. Komponenty písané pre tmavé
  pozadie (`text-white/60`, `bg-teal`, `border-white/5`…) tak fungujú bez
  zmeny – ~1 000 výskytov v 137 súboroch. `@theme` je teraz **bez `inline`**,
  aby utility odkazovali na `var(--color-*)` a dala sa paleta lokálne vrátiť.
- **Trieda `.mc-dark`** vracia tokeny na tmavú paletu pre tmavé bloky
  (pätička, karty procesu s fotkou). Redizajn ich pripúšťa najviac dva na
  stránke.
- **Nový súbor `src/app/redesign-tokens.css`** – rozšírenie brand tokenov
  (`--mc-bg`, `--mc-text-muted`, `--mc-line`, `--mc-heading-weight: 300`,
  prechody vypnuté). `brand-tokens.css` je kópia z repozitára značky a ostal
  nedotknutý.
- **Typografia**: nadpisy Kanit Light (300), zvýraznená časť nadpisu
  (`<span class="text-gradient">`) Kanit 600 namiesto tyrkysového gradientu.
  Telo Stolzl 300. Utility `font-bold` na nadpisoch prebíja nevrstvené
  pravidlo v `globals.css`.
- **Logo**: nová pozitívna verzia `public/logo/mediconect_medical-business-partner_pozit.svg`
  (navy logotyp `#18252E`, tyrkysový vták `#3C97A3` – farby prevzaté z
  oficiálnej pozitívnej verzie `mediconect_bird_pozit.png` v repozitári
  značky) v hlavičke; negatívna SVG verzia v pätičke. PNG `Logo final.png`
  ostáva pre OG obrázky a structured data.
- **Hero domovskej stránky**: schválený text z 13. 10. 2026 („Partner lekára
  v každej fáze kariéry.“ / „Vy sa venujete medicíne. My všetkému, čo ju
  obklopuje.“), nadtitul namiesto pill odznaku, sekundárne tlačidlo „Ako
  spolupracujeme“ (obrys) vedie na #proces. Bez gradientových efektov.
- **Pozadie** (`ScrollGradientBackground.tsx`): jednoliata svetlá plocha,
  rotujúce orby, vineta a mriežka odstránené.
- `PageHero`: nadtitul namiesto odznaku, nadpis Kanit Light.
  `MagicalButton`: navy výplň, biely text, bez rotujúceho rámu a žiary.
  `MediconectForm`: vlastné CSS premenné prepnuté na svetlú paletu.
  `SiteHeader`: biela lišta, po scrolle 1 px linka. `OrdeviaQr`: `bg-[#fff]`
  (po prehode tokenov by `bg-white` znamenalo tmavú plochu).
- **Karty krokov** (Cesta lekára na úvode, Postup na stránkach pilierov –
  `CestaLekara.tsx`, `PillarPage.tsx`): nové triedy `.mc-step`, `.mc-step-no`,
  `.mc-step-line` v `globals.css` – svetlý tyrkysový podklad, tyrkysový horný
  prúžok, vyplnené číslo; zvýraznený krok navy (`.mc-dark`). Dôvod: biele
  karty na bielom pozadí pôsobili sterilne (Viktor 31. 10. 2026).
- **Hlavička** (`SiteHeader.tsx`): lišta tónovaná `#EAF4F5` so spodnou
  tyrkysovou linkou, položky menu navy, hover mäkká tyrkysová pilulka,
  aktívna položka navy s bielym textom – menu sa farebne odlíši od obsahu.
- **Portfólio služieb** (`ServicesNebula.tsx`): stred orbitu nesie
  oficiálneho pozitívneho vtáka `public/logo/mediconect_bird_pozit.png`
  (biely vták sa na svetlom pozadí strácal), karta piliera má štýl
  `.mc-step` a ikona piliera vyplnený tyrkys.
- **Vertikálny rytmus**: sekcie mali 96–128 px odsadenie + vlastné vnútorné
  medzery, na svetlom pozadí vznikali prázdne plochy. V `globals.css`
  nevrstvené pravidlá sťahujú `py-16/20/24` a `lg:py-24/28/32` na 40–72 px;
  hero už nie je `min-h-screen` (indikátor scrollu odstránený), v
  `ServicesNebula` kratší nadpisový blok a orbit 440 px, obal v `HomeContent`
  bez vlastného `py-20`. Úvodná stránka: 7 000 → 4 700 px výšky.

**Prečo**

Rozhodnutie 31. 10. 2026 (Viktor): tmavé pozadie s tyrkysovými gradientmi
pôsobí ako technologický startup, nie ako diskrétny prémiový partner lekára.
Referencia avicenna-concierge.com – svetlo, ľahké písmo, veľké fotografie.
Návrh v Claude Design: tabuľa „Mediconect web — Klinická elegancia“
(desktop, mobil, design tokens). Vetva slúži na prejdenie celého webu
v novom štýle pred rozhodnutím o nasadení.

**Dotknuté súbory**

`src/app/globals.css`, `src/app/redesign-tokens.css` (nový),
`src/components/ScrollGradientBackground.tsx`, `SiteHeader.tsx`,
`SiteFooter.tsx`, `PageHero.tsx`, `MagicalButton.tsx`, `MediconectForm.tsx`,
`OrdeviaQr.tsx`, `src/app/(marketing)/HomeContent.tsx`,
`public/logo/*.svg` (nové).

**Čo treba doplniť ručne**

- Fotografie: svetlé pozadie odhalí kvalitu stock fotiek. Hero koláž
  (naklonené fotky) a fotky v sekciách nahradiť reálnym fotením
  (rozhodnutie: žiadne AI fotky). Dovtedy ostávajú existujúce.
- Po schválení preniesť nové tokeny do `brand/tokens.css` v repozitári
  Mediconect-sk/Mediconect a doplniť do brand manuálu pozitívnu verziu loga
  s podnadpisom „medical business partner“ a pätkové písmo pre citáty.
- Zvyšné sekcie homepage (12 sekcií z návrhu) sa prepisujú postupne po
  schválení – táto vetva mení štýl, nie obsah.

**Pozor na**

- Po prehode tokenov `bg-white` = tmavá plocha, `text-white` = tmavý text.
  Skutočne bielu plochu zapíšte ako `bg-[#fff]`. Tyrkys v texte dostane len
  nadtitul (`text-teal` + `uppercase` + `tracking-widest`), všetko ostatné
  `text-teal` je navy.
- `.rounded-2xl/.rounded-xl/.rounded-3xl` a `.shadow-*` sú globálne
  prepísané (4 px, bez tieňa) – ak komponent potrebuje väčšie zaoblenie,
  použite arbitrary hodnotu `rounded-[Npx]`.
- Stránka `/konzultacia` – formulár `KonzultaciaFormular` nemá obal
  `.mc-card`, preto je bez štýlov (stav už na `main`, nie dôsledok
  redizajnu). Rieši sa samostatne.

## 2026-10-30 – Pre koho: lekár ako osoba je prvá cieľová skupina

**Čo sa zmenilo**

- **Nová stránka `/pre-koho/pre-lekarov` („Pre lekárov")** – lekár ako osoba:
  pred atestáciou, zamestnaný lekár aj majiteľ praxe. Témy: kariéra a prechod
  do vlastnej praxe, príjem, zabezpečenie rodiny a majetok, dôchodok a renta;
  odkazy na piliere Business partner a Správa a ochrana majetku, blok
  MyMedical (osobný partner) a `FINANCE_DISCLOSURE`. Texty vychádzajú zo
  sekcie „Cesta lekára" na úvodnej stránke, bez nových tvrdení a čísel.
- **Sekcia „Pre koho pracujeme" na `/o-nas`**: prvá karta je **Lekár**,
  nadpis „Lekár, ambulancie a zdravotnícke zariadenia" s podtitulkom
  „Najprv lekár ako človek a jeho kariéra, potom jeho prax či zariadenie."
  Karta „Osobné značky lekárov" zo zoznamu cieľových skupín vypadla.
- **Osobná značka lekára je služba, nie cieľová skupina**: stránka
  `/pre-koho/pre-osobne-znacky-lekarov` ostáva na rovnakej adrese, ale v
  `ROUTES` má `parent: "/sluzby"` (drobčeky, pätička), v menu Healthcare
  marketing pribudla položka „Osobná značka lekára" a v `llms.txt` je pod
  Healthcare marketingom.
- Pätička „Pre koho" sa generuje z `ROUTES` – nová položka „Pre lekárov"
  je prvá, osobná značka v nej už nie je. `ForWhomStrip` (nepoužívaný
  komponent) zladený rovnako.
- Obrázok karty a bannera `public/images/segmenty/lekar.webp` je dočasný
  výrez z existujúcej fotky `hero-pracovny-stol.webp` (1000×437 px).

**Prečo**

Rozhodnutie 30. 10. 2026 pri príprave prezentácie portfólia: web mal medzi
cieľovými skupinami len zariadenia a „osobné značky lekárov", čo je
marketingový pojem. Chýbal lekár ako človek – jeho kariéra, príjem, rodina a
majetok nezávisle od toho, kde pracuje. Je to prvá cieľová skupina Medical
Business Partnera (zamestnaných lekárov oslovujeme rovnako ako majiteľov).

**Dotknuté súbory**

`src/lib/seo.ts`, `src/app/(marketing)/pre-koho/pre-lekarov/{page,Content}.tsx`,
`src/app/(marketing)/o-nas/Content.tsx`, `src/components/SiteHeader.tsx`,
`src/components/ForWhomStrip.tsx`, `src/app/llms.txt/route.ts`,
`public/images/segmenty/lekar.webp`.

**Čo treba doplniť ručne**

- Reálnu fotku pre kartu a banner „Lekár" (16:7 a 21:9) namiesto dočasného
  výrezu – dodá Viktor.

---

# Changelog

Chronologický záznam zmien v projekte, najnovšie hore.

Pravidlá zápisu sú v [CLAUDE.md](CLAUDE.md). Každý zásah do kódu musí mať
záznam – uvádzajte vždy aj **prečo**, nielen čo sa zmenilo.

---

## 2026-10-31 – Ordevia Connect na webe: ukážka pre pacienta, cesta pacienta a grafika

**Čo sa zmenilo**
- Hero stránky Ordevia Connect: nové tlačidlo „Pozrieť ukážku pre pacienta“ (connect-demo.ordevia.sk).
- Nová grafická sekcia „Štyri kroky, jeden tok“: objednanie bez účtu → potvrdenie e-mailom → príprava → pripomienky a správy.
- Sekcia Bezpečnosť: diagram toku údajov (pacient → prihlásenie cez Supabase Auth → databáza vo Frankfurte, EÚ).
- Text o súhlasoch zmiernený na overiteľné tvrdenie („Svoje súhlasy (e-mail, SMS) vidí v profile.“).

**Prečo**
Stránka mala len texty a karty. Vizuálne ukázanie cesty pacienta a toku údajov je zrozumiteľnejšie. Všetky tvrdenia sú overené podľa ORDEVIA.md, tabuľka 4. Ceny, referencie a certifikácie zámerne nie sú.

**Dotknuté súbory**
- `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Grafiky sú čisto textovo-ikonové, bez screenshotov pacientskej aplikácie. Ak sa pridajú screenshoty, najprv overiť, že zobrazujú nasadenú verziu.

---

## 2026-10-31 – Jazyk značky: sľuby výsledku, databáza pacientov, jedna výzva, postup po konzultácii

**Čo sa zmenilo**
- Domov: krok 04 procesu bez sľubu „ekonomický rast“ (jemnejšie: „lepší prehľad o tom, ako sa vaša prax vyvíja“).
- Domov: nová sekcia „Čo dostanete za prvý rok“ (písomný plán, mesačný prehľad kľúčových čísel, ročná revízia).
- Jediná výzva sa volá „Bezplatná 30-minútová konzultácia“ na hero tlačidle, na tlačidle pri záverečnej výzve a na stránke /konzultacia.
- /konzultacia: nový názov a podnadpis (bezplatnosť, 30 minút) + sekcia „Čo sa stane po rozhovore“ (rozhovor → detailný audit → návrh implementácie → dohoda o spolupráci → strategická realizácia).
- Healthcare marketing: odstránený jazyk o pacientoch ako o aktíve a „generátore príjmov“; sľub „nových pacientov a merateľnej návratnosti“ nahradený popisom merania.
- Akvizícia: odstránený sľub výsledku.
- O nás, hodnota Inovácie: „zlepšujú ekonomické výsledky“ nahradené „pomáhajú mať prax lepšie pod kontrolou“.
- Správa a ochrana majetku: „Jediný cieľ: rast“ → „ochrana a rozvoj“; „Modelová situácia“ → „Ilustračný príklad (fiktívna situácia)“.
- Business partner: „Modelová situácia“ → „Ilustračný príklad (fiktívna situácia)“.
- Výsledky: čísla označené ako „Klient A, anonymizované“; sľub „rast vašej praxe“ a „maximum za každé euro“ zmiernené; blok „Ukážka reportu“ odstránený (report z demoverzie nie je dostupný, text o reportingu čaká na overenie); nadpis výzvy „Chcete podobný prístup aj vo vašej praxi?“.
- Správa a ochrana majetku, Ochrana majetku: absolútne právne tvrdenie („nárok sa zastaví… nedosiahne“) nahradené formuláciou, že rozsah posúdi právnik.
- Kontakt: adresa vedie na mapu; formulár spomína bezplatnú 30-minútovú konzultáciu.
- Domov, newsletter: „Zákulisie úspešných ambulancií“ → „Zákulisie praxe“.
- O nás: „Trendy meníme na výsledky“ → „Trendy premieňame na praktické riešenia“; longevity vysvetlený jednou vetou.
- Efektívna a zisková ambulancia → „Efektívna ambulancia“ (menu, pätička, karta Business partner, titulok stránky).

**Prečo**
Web sľuboval výsledky (rast, nových pacientov, návratnosť) bez dôkazu a hovoril o databáze pacientov komerčným jazykom, čo nie je v súlade s etickým kódexom ani s hlavným princípom značky „Diagnóza pred odporúčaním“. Výzva na konzultáciu mala tri rôzne názvy a chýbalo vysvetlenie, čo sa stane po rozhovore.

**Dotknuté súbory**
- `src/app/(marketing)/HomeContent.tsx`
- `src/app/(marketing)/konzultacia/Content.tsx`
- `src/app/(marketing)/sluzby/Content.tsx`
- `src/app/(marketing)/o-nas/Content.tsx`
- `src/app/(marketing)/business-partner/Content.tsx`
- `src/app/(marketing)/sprava-a-ochrana-majetku/Content.tsx`
- `src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`
- `src/app/(marketing)/vysledky/Content.tsx`
- `src/app/(marketing)/kontakt/Content.tsx`
- `src/app/(marketing)/HomeContent.tsx`
- `src/lib/seo.ts`
- `src/components/BusinessPartnerAreas.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Výsledky: doplniť obdobie merania a východiskový stav čísel pre Klienta A (potvrdiť, že ide o anonymizované dáta).
- Ukážka reportu na /vysledky: skontrolovať, že PDF neobsahuje identifikovateľné klientske údaje.

**Pozor na**
- Údaje „160 miliónov eur“ (MyLife) a „27 rokov skúseností“ boli potvrdené majiteľom, ponechané bez zmeny.
- Sprostredkovanie financovania a pojem „podiel s opciou“ ponechané podľa rozhodnutia majiteľa (licencia pokrytá).

---

## 2026-10-29 – Menu Business partner: doplnené Financovanie liečby

**Čo sa zmenilo**
- Položka „Financovanie liečby“ pridaná do rozbaľovacieho menu Business partner v hlavičke (desktop aj mobil).

**Prečo**
Stránka Financovanie liečby bola na webe, ale menu v hlavičke ju neobsahovalo. Zoznam v hlavičke je zapísaný ručne a nový odkaz do neho nebol doplnený.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Pri každej novej podstránke Business partner pridať odkaz aj do zoznamu `navGroups` v `SiteHeader.tsx`, inak v menu chýba.

## 2026-10-29 – Business partner: nová podsekcia Financovanie liečby

**Čo sa zmenilo**
- Nová stránka `/business-partner/financovanie-liecby` (`page.tsx` + `Content.tsx`, šablóna `PillarPage`). Texty podľa koncepcie schválenej 29. 10. 2026.
- Nová položka v `ROUTES` (`src/lib/seo.ts`): metadata, sitemap, llms.txt a drobčeky sa vygenerujú automaticky.
- Nová kartička v sekcii Business partner (`BusinessPartnerAreas.tsx`).
- Povinný text `FINANCE_DISCLOSURE` je pod obsahom stránky, plus upozornenie, že financovanie nie je zaručené.

**Prečo**
Klinikám s drahou liečbou chýba riešenie pre pacientov, ktorí nemajú celú sumu naraz. Partner MyLife / UNIVERSAL potvrdil krytie financovania liečby pre zdravotnícke zariadenia a online vybavenie do 24 hodín.

**Dotknuté súbory**
- `src/app/(marketing)/business-partner/financovanie-liecby/page.tsx`
- `src/app/(marketing)/business-partner/financovanie-liecby/Content.tsx`
- `src/lib/seo.ts`
- `src/components/BusinessPartnerAreas.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič. Obrázok je zatiaľ zdieľaný s podsekciou Financovanie podnikania; ak bude vlastný, doplní sa.

**Pozor na**
- Stránka nerozhoduje o schválení úveru. Rozhodnutie patrí partnerovi s licenciou.
- Tvrdenie „do 24 hodín“ bolo potvrdené Viktorom; pri zmene procesu ho treba upraviť.
- Overené zostavením. Obsah na živom webe treba skontrolovať po nasadení.

## 2026-10-29 – Ochrana osobných údajov: dotazníky s osobným odkazom

**Čo sa zmenilo**
- Na stránke /ochrana-osobnych-udajov pribudol bod 3.6 „Dotazníky s osobným odkazom a príprava spolupráce“ (účel, právny základ čl. 6 ods. 1 písm. b) GDPR, kto má prístup, zákaz zdravotných údajov).
- Doplnené v bode 2 (rozsah údajov), 4 (doba uchovávania – počas rokovaní a spolupráce + najviac 3 roky) a 5 (sprostredkovatelia Supabase, Vercel, Resend platia aj pre dotazníky).
- Dátum poslednej aktualizácie: 29. 10. 2026.

**Prečo**
Ordevia posiela klientom Mediconectu dotazníky s osobným odkazom (úvodný audit podnikania, firiem a majetku). Dotazník od 29. 10. 2026 zobrazuje poučenie a odkazuje na túto stránku (Ordevia #3524), no zásady dotazníky vôbec nespomínali – poučenie a zásady sa museli zhodovať.

**Dotknuté súbory**
- `src/app/(marketing)/ochrana-osobnych-udajov/Content.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Text bodu 3.6 sa musí zhodovať s poučením v Ordevii (`OCHRANA_UDAJOV_MEDICONECT` v šablóne Diagnostický audit). Pri zmene jedného upraviť aj druhé.

---

## 2026-10-29 – Náborový management: jedna podstránka pre sestry, lekárov aj ďalší personál

**Čo sa zmenilo**
- `/business-partner/naborovy-management` pokrýva výber sestry, lekára aj ďalšieho zdravotníckeho personálu: nový podnadpis a úvod, karty „Pre koho“ podľa profesie (sestra, lekár, ďalší personál), oslovenie podľa profesie a diskrétny prístup k lekárom (komunita MyMedical, rezidenti).
- Samostatná podstránka `/business-partner/nabor-lekarov` zrušená; adresa trvalo presmerovaná (301) na Náborový management v `next.config.mjs`. Odstránený jej záznam v `seo.ts` aj položka v menu.
- Upravený titulok a popis v `seo.ts`, text karty na `/business-partner` a karta Business partner na úvodnej stránke („nábor sestier, lekárov a personálu“).

**Prečo**
Viktor chce jednu ucelenú službu Náborový management namiesto dvoch podstránok.

**Dotknuté súbory**
- `src/app/(marketing)/business-partner/naborovy-management/Content.tsx`
- `src/app/(marketing)/business-partner/nabor-lekarov/` (odstránené)
- `next.config.mjs`, `src/lib/seo.ts`, `src/components/SiteHeader.tsx`, `src/components/BusinessPartnerAreas.tsx`, `src/components/ServicesNebula.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Presmerovanie z `/business-partner/nabor-lekarov` nechať – adresa bola krátko verejná.

## 2026-10-29 – Nová podstránka Nábor lekárov, upravená modelová situácia Náborového managementu

**Čo sa zmenilo**
- Nová podstránka `/business-partner/nabor-lekarov` – variant Náborového managementu pre výberové konanie na lekára (šablóna `PillarPage`), záznam v `src/lib/seo.ts`, položka v menu Business partner za „Náborový management“.
- Náborový management: nový text modelovej situácie podľa Viktora a odkaz na Nábor lekárov v súvisiacich stránkach.

**Prečo**
Viktor chce ponúkať nábor aj na lekárov. Pri lekároch je hlavným kanálom komunita MyMedical a rezidenti, nie inzerát; text to zdôrazňuje a zároveň dodržiava rovnaké pravidlá ako pri sestrách (výber v mene klienta, žiadna vlastná databáza uchádzačov, MyMedical je kanál na zverejnenie ponuky).

**Dotknuté súbory**
- `src/app/(marketing)/business-partner/nabor-lekarov/Content.tsx`, `page.tsx` (nové)
- `src/app/(marketing)/business-partner/naborovy-management/Content.tsx`
- `src/lib/seo.ts`, `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič. Karta v mriežke `/business-partner` pre Nábor lekárov zatiaľ nie je (chýba fotografia).

**Pozor na**
- Opakovanie výberu je na webe naviazané na „podmienky zmluvy“ (Viktor 29. 10. 2026) – web nesmie sľubovať viac ako zmluva o nábore (jedno opakovanie pri skončení v skúšobnej dobe).

## 2026-10-29 – Náborový management: karta na /business-partner a fotografia

**Čo sa zmenilo**
- Nová karta „Náborový management“ v mriežke oblastí na `/business-partner` (`BusinessPartnerAreas.tsx`), pred Zamestnaneckými benefitmi. Mriežka má teraz 8 kariet, takže posledná karta už nie je roztiahnutá na celú šírku.
- Fotografia aj pod úvodným textom podstránky `/business-partner/naborovy-management`.

**Prečo**
Podstránka bola zverejnená bez karty v prehľade, lebo ostatné karty majú fotografiu. Viktor chcel vhodnejší motív, nie nutne zdravotnícky.

**Fotka** Unsplash 1586281380349-632531db7ed4 (životopis na podložke vedľa notebooku; licencia Unsplash – bezplatné komerčné použitie), `public/images/business-partner/naborovy-management.webp`, 1400 × 934, WebP.

**Dotknuté súbory**
- `src/components/BusinessPartnerAreas.tsx`
- `src/app/(marketing)/business-partner/naborovy-management/Content.tsx`
- `public/images/business-partner/naborovy-management.webp` (nový)
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Na fotografii je anglický nápis „My Resume“ – ak bude prekážať, vymeniť za iný motív bez textu.

## 2026-10-29 – Nová podstránka Business partner → Náborový management

**Čo sa zmenilo**
- Nová podstránka `/business-partner/naborovy-management` (šablóna `PillarPage`, rovnaká ako ostatné podstránky Business partner).
- Záznam v `src/lib/seo.ts` (titulok, popis, štruktúrované dáta, sitemap), položka v menu Business partner v `SiteHeader.tsx` (pred Zamestnanecké benefity).
- Úvodná stránka, karta piliera Business partner: doplnené „nábor sestier a personálu“.
- Kanály oslovenia bez siete MyMedical; namiesto nej e-mailová kampaň pre zamestnancov a klientov klienta, platená kampaň na sociálnych sieťach ako služba navyše s osobitným nacenením (rozhodnutie Viktora 29. 10. 2026).

**Prečo**
Mediconect predáva službu výberového konania na zdravotnícky personál (prvá pozícia: zdravotná sestra). Stránka opisuje službu tak, ako ju upravuje zmluva: zamestnávateľom a prevádzkovateľom údajov je klient, Mediconect nevedie vlastnú databázu uchádzačov (zákon č. 5/2004 Z. z.), žiadne garancie ani mená klientov.

**Dotknuté súbory**
- `src/app/(marketing)/business-partner/naborovy-management/Content.tsx`, `page.tsx` (nové)
- `src/lib/seo.ts`, `src/components/SiteHeader.tsx`, `src/components/ServicesNebula.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič. Karta v mriežke na `/business-partner` (`BusinessPartnerAreas.tsx`) príde s fotografiou v ďalšej zmene.

**Pozor na**
- Text nesmie sľubovať „databázu sestier“ ani výsledok – rozpor so zmluvou a so zákonom o službách zamestnanosti.
## 2026-10-29 – Formulár na /kontakt: zamestnaný lekár nevypĺňa názov praxe

**Čo sa zmenilo**
- Ak je zvolená etapa „Som zamestnaný lekár“, formulár skryje blok „O vašom zariadení“ (typ subjektu, názov praxe, mesto, web). Povinné je už len meno a e-mail.
- Server (`/api/dopyt`) prijme dopyt bez typu subjektu a názvu praxe. Ak chýbajú, uloží „Zamestnaný lekár“ a „—“.

**Prečo**
Audit (2026-10-29) zistil, že povinný názov praxe odrádza zamestnaných lekárov, ktorí žiadnu prax nemajú.

**Dotknuté súbory**
- `src/components/MediconectForm.tsx`
- `src/app/api/dopyt/route.ts`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Ostatné etapy (majiteľ, zakladateľ) majú polia povinné ako predtým.
- Overené zostavením. Odoslanie dopytu zamestnaným lekárom treba otestovať na živom webe a skontrolovať, či sa správne zapíše do CRM.

## 2026-10-29 – Jeden vstup pre konzultácie: /konzultacia

**Čo sa zmenilo**
- Všetky tlačidlá a odkazy na kontakt (hlavička, hero, pás „Cesta lekára“, výzva v CTA) vedú na `/konzultacia`. Nič sa neotvára v modálnom okne.
- Odkaz `?kontakt=true` presmeruje na `/konzultacia`.
- Z layoutu a domovskej stránky sa odstránil modálny formulár `ContactModal`. Súbor zostáva v repozitári, ale nikde sa nevolá.

**Prečo**
Audit (2026-10-29) zistil tri rôzne vstupy na konzultáciu. Modálny formulár vyžadoval názov kliniky a telefón, čo zamestnaných lekárov odradilo. Stránka `/konzultacia` takéto povinné polia nemá.

**Dotknuté súbory**
- `src/app/(marketing)/layout.tsx`
- `src/app/(marketing)/HomeContent.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Formulár na `/kontakt` (`MediconectForm.tsx`) zostáva nezmenený. Má vlastné povinné polia, ktoré audit tiež označil; je to samostatná úloha.
- Overené zostavením. Na živom webe treba skontrolovať, že všetky tlačidlá vedú na `/konzultacia`.

## 2026-10-29 – Hlavný nadpis na domovskej stránke je viditeľný hneď

**Čo sa zmenilo**
- Nadpis, podnadpis a hlavné tlačidlá v hero sekcii majú `initial={false}`. Pôvodné HTML ich obsahuje vo finálnom stave, takže nie sú skryté (`opacity:0`) až do načítania JavaScriptu.
- Úvodná animácia sa pri načítaní už nespúšťa. Ostatné animácie na stránke zostávajú.

**Prečo**
Audit (2026-10-29) odhalil, že mobilný LCP je 3,6 s, pretože hlavný nadpis sa zobrazí až po animácii. Overené v zdrojovom HTML: nadpis mal inline `opacity:0`.

**Dotknuté súbory**
- `src/app/(marketing)/HomeContent.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Pri ďalšom zásahu do hero sekcie nepoužívať `initial={{ opacity: 0 }}` na texty, ktoré majú byť pri LCP viditeľné.
- Overené zostavením a lokálnym serverom: HTML obsahuje nadpis s `opacity:1`. Meranie LCP na reálnom iPhone treba potvrdiť po nasadení.

## 2026-10-29 – Hlavička bez prednačítavania podstránok

**Čo sa zmenilo**
- Všetky odkazy v hlavičke (`SiteHeader.tsx`) majú `prefetch={false}`. Prehliadač si ich nesťahuje vopred.

**Prečo**
Pri otvorení domovskej stránky sa na pozadí sťahovali obsahy podstránok z menu (napríklad „Služby“ a „Ordevia“), aj keď ich používateľ nevidel. Na pomalom mobilnom pripojení to zaberalo prenos a čas procesora.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Odkazy v hlavičke sa sťahujú až po kliknutí, takže prvé prepnutie stránky môže byť o chvíľu pomalšie. Odkazy v obsahu stránok zostávajú bez zmeny.

## 2026-10-29 – Písma vo formáte WOFF2 (menšie načítanie)

**Čo sa zmenilo**
- Tri štýly písma Stolzl (tučné, stredné, pravidelné) sa sťahujú vo formáte WOFF2. Všetky štýly sú k dispozícii, pôvodné OTF súbory ostali ako záložný formát.
- V `globals.css` je pri každom `@font-face` WOFF2 ako prvá možnosť a OTF ako záloha.

**Prečo**
Stránka pri prvom načítaní sťahovala písma v OTF, spolu okolo 165 KB. WOFF2 je približne o polovicu menšie, úspora je zhruba 80 KB.

**Dotknuté súbory**
- `src/app/globals.css`
- `public/fonts/*.woff2` (6 nových súborov)

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Pôvodné OTF súbory sa nemažú, sú potrebné ako záloha pre prehliadače bez WOFF2.
- Overené zostavením a rozpoznaním všetkých šiestich súborov. Vzhľad písma na iPhone treba skontrolovať.

## 2026-10-29 – Mobilné menu: tlačidlo X je znova klikateľné

**Čo sa zmenilo**
- Panel mobilného menu je pod hlavičkou (`z-40`, hlavička `z-50`). Predtým panel prekrýval tlačidlo X a menu sa dalo zatvoriť len klepnutím na tmavé pozadie.

**Prečo**
Pri otvorenom menu sa tlačidlo X nedalo stlačiť. Na iPhone to vyzeralo ako pomalé zatváranie.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Overené zostavením a lokálnym testom v emulácii iPhone 13 Pro: zatvorenie cez X trvá približne 0,2 s. Na reálnom iPhone treba ešte overiť.

## 2026-10-29 – Mobilné menu sa zatvára okamžite

**Čo sa zmenilo**
- Pri zatváraní sa panel a prekryv skryjú okamžite, bez animácie. Otváranie zostáva animované (200 ms).

**Prečo**
Aj po skrátení na 150 ms sa zatváranie na iPhone zdalo pomalé. Animácia pri zatváraní je zbytočná, keďže menu sa zatvára z voľby používateľa.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Prechody sú viazané na stav „otvorené“ (`peer-checked:`). Pri zatváraní sa preto použije základný štýl bez prechodu. Overené len zostavením, na iPhone treba skontrolovať.

## 2026-10-29 – Rýchlejšie zatváranie mobilného menu

**Čo sa zmenilo**
- Zatváranie panela a prekryvu trvá 150 ms (predtým 200 ms).
- Viditeľnosť sa mení spolu s posunom, takže panel zmizne presne vtedy, keď dobehne animácia.

**Prečo**
Na iPhone sa panel po zatvorení skrýval pomaly.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Čas sa overil len zostavením (`npm run build`). Na iPhone treba skontrolovať, či je zatváranie dostatočne rýchle.

## 2026-10-29 – Mobilné menu sa otvára aj bez čakania na JavaScript

**Čo sa zmenilo**
- Mobilné menu je v HTML stránky od začiatku. Ovláda ho skrytý checkbox (`#mobile-menu-toggle`), hamburger je jeho `label`.
- Prekryv a panel menu sa zobrazujú cez CSS (`peer-checked:`), nie cez stav v Reacte. Animácia je jednoduchý posun a fade (200 ms), framer-motion sa v menu už nepoužíva.
- Odstránený samostatný handler na kliky mimo menu (prekryv ho nahrádza). Zatváranie pri scrollovaní a zámok scrollovania tela zostali.

**Prečo**
Na iPhone 13 Pro v Safari trvalo od načítania po otvorenie menu približne 4 sekundy. Menu sa nedalo otvoriť, kým sa nenačítal a nespustil JavaScript. Teraz funguje hamburger hneď po zobrazení stránky.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`
- `CHANGELOG.md`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Overené je len zostavenie (`npm run build`). Vzhľad a animácia na reálnom iPhone sa ešte musia skontrolovať.
- Ak sa stav checkboxu po načítaní JavaScriptu nezhoduje s otvoreným menu, príčina je v kombinácii `checked` a natívneho prepínania. Riešenie je v komponente `SiteHeader`.

## 2026-10-28 – Rýchlejšie mobilné menu

**Čo sa zmenilo**
- Prekryv mobilného menu: `backdrop-blur-sm` nahradený plnou priehľadnosťou `bg-black/70`.
- Hlavička pri scrollovaní: rozmazanie pozadia (`blur 20px`) len od šírky 768 px (`md:`); na mobile vypnuté.
- Animácia panela menu: pružina (`spring`) nahradená krátkym posunom 0,25 s (`easeOut`).

**Prečo**
Na mobile sa menu otváralo pomaly kvôli rozmazaniu nad celou obrazovkou a pružinovej animácii na slabších telefónoch. Hlavička s rozmazaním pri scrollovaní zaťažovala každý pohyb stránky.

**Dotknuté súbory**
- `src/components/SiteHeader.tsx`

**Čo treba doplniť ručne**
- Nič.

**Pozor na**
- Veľkosť JS balíkov (okolo 570 KB) sa nezmenila. Ak treba ďalšie zrýchlenie, je to samostatná úloha (dynamické načítanie menu).
- Logo `logo 2.png` v sekciách služieb (186 KB) zostáva; zmenšenie je samostatná zmena.

## 2026-10-26 – Čitateľná pätička na mobile (kontrast a miesto pre tlačidlo cookies)

**Čo sa zmenilo** V pätičke sa zvýšil kontrast textu: odkazy, kontakty, adresa a popis značky z `text-white/40` na `text-white/75`, spodný pruh z `text-white/30` na `text-white/65`, nadpisy stĺpcov z `text-white/80` na `text-white`, ikony sociálnych sietí z `text-white/50` na `text-white/75` (rámik `white/10` → `white/20`). Pätička má na mobile väčší spodný odstup (`pb-28`, od `md` opäť `pb-16`).

**Prečo** Na mobile sa text pätičky strácal v tmavom pozadí. Pomer kontrastu bol 3,8 : 1 (white/40) a 2,7 : 1 (white/30), čo nespĺňa WCAG AA (min. 4,5 : 1) a nezodpovedá ani brand manuálu („na tmavých plochách biely alebo svetlý text“). Nové hodnoty majú 10,6 : 1 a 8,2 : 1. Okrúhle plávajúce tlačidlo cookies vľavo dole zároveň na mobile prekrývalo posledné riadky adresy (IČ DPH).

**Dotknuté súbory** `src/components/SiteFooter.tsx`, `CHANGELOG.md`

**Čo treba doplniť ručne** Nič.

**Pozor na** Pri ďalších úpravách pätičky nepoužívať pre text na tmavom pozadí priehľadnosť bielej pod 65 % – pod touto hranicou kontrast klesá pod WCAG AA. Spodný odstup `pb-28` nezmenšovať, kým je tlačidlo cookies plávajúce (`CookieConsent.tsx`, `fixed bottom-4 left-4`).

---

## 2026-10-25 – Kúpele a rehabilitácia namiesto wellness

**Čo sa zmenilo** Z ponuky „Pre koho“ a z výberu v prihlasovacom formulári zmizol segment „Kúpele a wellness“. Nahradil ho segment „Kúpele a rehabilitácia“ pre kúpele a rehabilitačné prevádzky. Stránka pre segment sa presunula z `/pre-koho/pre-kupele-a-wellness` na `/pre-koho/pre-kupele-a-rehabilitacia`; text stránky je prepísaný na liečbu, obnovu zdravia a pacientov (wellness a relax z textov odstránené). Starú adresu presmeruje 301 v `next.config.mjs`.

**Prečo** Vedenie sa rozhodlo zamerať na kúpele a rehabilitačné prevádzky. Wellness nie je zdravotnícky segment a text o relaxe nezodpovedal ponuke služieb, ktoré chceme predávať.

**Dotknuté súbory** `src/app/(marketing)/pre-koho/pre-kupele-a-rehabilitacia/` (premenovaný priečinok, obsah), `src/lib/seo.ts` (záznam ROUTES), `src/components/ForWhomStrip.tsx`, `src/components/MediconectForm.tsx` (možnosť „Kúpele / rehabilitácia“), `src/app/(marketing)/pre-koho/Content.tsx`, `src/app/(marketing)/o-nas/Content.tsx`, `src/app/llms.txt/route.ts`, `next.config.mjs` (redirect), `BLOG.md` (plán článku).

**Čo treba doplniť ručne** Nič. Obrázok `public/images/segmenty/kupele-a-wellness.webp` zostal pod pôvodným názvom, pretože iba mení názov súboru bez zmeny obsahu; názov súboru sa dá premenovať neskôr.

**Pozor na** Stará adresa `/pre-koho/pre-kupele-a-wellness` musí zostať v redirectoch, inak vypadnú odkazy z externých stránok a vyhľadávačov. Nový slug treba používať aj v ďalších odkazoch.

## 2026-10-27 – GEO: AI vyhľadávače poznajú všetky tri piliere Mediconectu

**Čo sa zmenilo** `/llms.txt` (podklad pre ChatGPT, Perplexity, Claude, Gemini) nanovo opisuje Mediconect podľa aktuálneho posolstva z `ROUTES["/"]` a obsahuje sekcie **Business partner** (8 stránok) a **Správa a ochrana majetku** (7 stránok) s informáciou o NBS. Poznámky pre AI uvádzajú všetky tri oblasti, regulačný rámec finančných služieb a jednoznačnú identitu firmy. Schéma `Organization` dostala `disambiguatingDescription`, `LocalBusiness` rozšírené `knowsAbout` a neutrálny názov katalógu služieb.

**Prečo** `llms.txt` stále opisoval Mediconect ako „marketingovú agentúru špecializovanú výhradne na zdravotníctvo“ a 15 stránok dvoch hlavných pilierov v ňom vôbec nebolo. AI vyhľadávače tak firmu opisovali neúplne a Google AI prehľad si ju 25. 10. 2026 zamieňal s iným subjektom s podobným názvom.

**Dotknuté súbory** `src/app/llms.txt/route.ts`, `src/lib/seo.ts`, `src/app/layout.tsx`, `SEO.md`, `CHANGELOG.md`

**Pozor na** Sekcie v `llms.txt` sú vymenované ručne – novú stránku piliera treba doplniť aj tam. Mená iných značiek do textov pre AI nepatria.

---

## 2026-10-25 – Odkazy na Facebook, Instagram a Google profil v pätičke webu

**Čo sa zmenilo** V pätičke (stĺpec Kontakt) pribudli tri ikony s odkazmi na oficiálne profily: Facebook, Instagram a Google profil firmy. Zdrojom je nové pole `SOCIAL_LINKS` v `src/lib/seo.ts`; `SOCIAL_PROFILES` (sameAs v štruktúrovaných dátach) sa z neho odvodzuje, takže viditeľné odkazy a `sameAs` sa nemôžu rozísť. Klik na ikonu sa meria ako udalosť `klik_socialna_siet` s vlastnosťou `siet`.

**Prečo** Profily boli doteraz prepojené len neviditeľne (sameAs). Návštevník webu ich nenašiel a prepojenie fungovalo iba jedným smerom pre Google. Viditeľný odkaz s `rel="me"` potvrdzuje vlastníctvo profilov obojsmerne (profily už odkazujú na www.mediconect.sk) a ikona Google profilu vedie lekárov tam, kde môžu nechať recenziu.

**Dotknuté súbory** `src/lib/seo.ts`, `src/components/SiteFooter.tsx`, `src/components/Analytics.tsx`, `src/lib/track.ts`, `SEO.md`, `CHANGELOG.md`

**Čo treba doplniť ručne** Firemný LinkedIn, keď vznikne – jeden záznam v `SOCIAL_LINKS` (ikonu doplniť do `SOCIAL_ICONS` v pätičke, inak sa zobrazí všeobecná).

**Pozor na** Odkazy na zdieľanie článkov (`facebook.com/sharer`) sa ako `klik_socialna_siet` nemerajú – udalosť sa viaže na atribút `data-socialne-profily`, nie na doménu.

---

## 2026-10-25 – Instagram a Google profil firmy v štruktúrovaných dátach (sameAs)

**Čo sa zmenilo** `SOCIAL_PROFILES` v `src/lib/seo.ts` doplnené o Instagram Mediconectu a Google profil firmy (odkaz na Mapy cez CID).

**Prečo** Nadväzuje na zápis s Facebookom nižšie. Google profil firmy a Instagram boli v ten istý deň zosúladené s webom (popis, kategória, kontakty, odkaz na web) – prepojenie zo strany webu potvrdzuje Googlu, že ide o tú istú firmu.

**Dotknuté súbory** `src/lib/seo.ts`, `CHANGELOG.md`

**Čo treba doplniť ručne** Firemný LinkedIn, keď vznikne.

---

## 2026-10-25 – Facebook stránka v štruktúrovaných dátach (sameAs)

**Čo sa zmenilo** `SOCIAL_PROFILES` v `src/lib/seo.ts` obsahuje Facebook stránku Mediconect. Pole sa vypisuje ako `sameAs` v schéme `Organization` aj `LocalBusiness` v `src/app/layout.tsx`.

**Prečo** Pole bolo prázdne, takže Google ani AI vyhľadávače nevedeli prepojiť web s profilmi firmy – Mediconect bol pre ne neznáma entita a pri hľadaní „Mediconect“ sa plietol so zahraničnou firmou Mediconecta. Facebook stránka bola v ten istý deň zosúladená s webom (popis, kategória, adresa, titulná fotka).

**Dotknuté súbory** `src/lib/seo.ts`, `CHANGELOG.md`

**Čo treba doplniť ručne** Po založení Google profilu firmy a firemného LinkedInu pridať ich adresy do toho istého poľa.

**Pozor na** Používa sa číselná adresa stránky (`profile.php?id=…`), ktorá platí trvalo aj po nastavení vlastného mena stránky.

---

## 2026-10-25 – Meranie návštevnosti a konverzií

**Čo sa zmenilo** Pribudli Vercel Web Analytics a Vercel Speed Insights (balíky `@vercel/analytics`, `@vercel/speed-insights`) ako primárne meranie bez cookies. Nová funkcia `trackEvent` v `src/lib/track.ts` posiela konverzné udalosti (odoslanie dopytu, kontaktu, konzultácie, prihlásenie na newsletter, klik na telefón, e-mail a prechod na MyMedical) do Vercelu aj do GA4. Cookie lišta má voliteľné kategórie predvolene vypnuté. Schéma `Organization` a `WebSite` už nepíše „marketingová agentúra“, ale preberá popis z `ROUTES["/"]`. Nový meta popis domovskej stránky (schválil Viktor 25. 10. 2026): „Partner lekára v každej fáze kariéry. Vy sa venujete medicíne, my všetkému okolo: štart a financovanie praxe, marketing, efektívna ambulancia aj ochrana majetku.“ – platí pre výsledky vyhľadávania, zdieľanie, štruktúrované dáta aj llms.txt. Zásady cookies dopĺňajú odsek o meraní bez cookies.

**Prečo** Web nemal zapnuté žiadne meranie – nebolo vidieť, koľko lekárov príde, odkiaľ a koľko z nich pošle dopyt. GA4 bol pripravený, ale bez ID sa nenačítal a po zapnutí by kvôli odmietnutým cookies videl len časť návštev. Predzaškrtnuté prepínače v nastaveniach cookies nie sú platný súhlas podľa GDPR. Popis „marketingová agentúra“ v štruktúrovaných dátach odporoval pozícii Medical Business Partner a Google aj AI vyhľadávače ho čítajú ako fakt o firme.

**Dotknuté súbory** `src/components/Analytics.tsx`, `src/lib/track.ts` (nový), `src/components/CookieConsent.tsx`, `src/components/MediconectForm.tsx`, `src/components/ContactModal.tsx`, `src/components/KonzultaciaFormular.tsx`, `src/app/(marketing)/HomeContent.tsx`, `src/app/layout.tsx`, `src/app/(marketing)/zasady-cookies/Content.tsx`, `SEO.md`, `package.json`

**Čo treba doplniť ručne** Vo Verceli zapnúť Web Analytics a Speed Insights pre projekt `antigravity-web`. Overiť doménu v Google Search Console a odoslať sitemapu (postup v `SEO.md`, kapitola 4).

**Pozor na** Vlastné udalosti vo Vercel Web Analytics vyžadujú plán Pro. Do vlastností udalostí nikdy neposielať osobné údaje. Popis v schéme sa teraz mení spolu s meta popisom domovskej stránky v `src/lib/seo.ts`.

---

## 2026-10-23 – Farby webu podľa brand manuálu, jeden zdroj tokenov

**Čo sa zmenilo** Celý web prešiel z neoficiálnych odtieňov na paletu z Brand manuálu 2026: navy #0D1B2A → #041D2C, najtmavšie pozadie #060F18 → Ink #0C141A, tyrkysová #4ECDC4 / #2DD4BF → #4CADB6, cyan #06B6D4 → svetlá tyrkysová #88D5DB, pomocné tmavé odtiene (#0A1628, #0F172A, #0B1622, #07131D, #0B1820) zjednotené na Navy/Ink, svetlejšia navy #1B2D45 → #12303A. Rovnako aj rgba varianty. Nový súbor `src/app/brand-tokens.css` (premenné `--mc-*`) je kópia `brand/tokens.css` z repozitára Mediconect-sk/Mediconect; `@theme` v `globals.css` z neho číta navy, ink, tyrkysovú a písmo nadpisov. Pribudla trieda `teal-light` (#88D5DB).

**Prečo** Web používal farby, ktoré v brand manuáli nie sú (žiarivejšia tyrkysová, iná navy). Mediconect, MyMedical, brožúra a Ordevia tak nemali rovnakú identitu. Tokeny na jednom mieste znamenajú, že zmena značky sa urobí raz.

**Dotknuté súbory** `src/app/globals.css`, `src/app/brand-tokens.css` (nový), 18 komponentov a stránok s pevne zapísanými farbami, OG obrázky (`src/app/og/[sekcia]/route.tsx`), interné notifikačné e-maily (`src/app/api/contact`, `src/app/api/dopyt`).

**Pozor na** `brand-tokens.css` sa needituje tu – zmena ide do `Mediconect/brand/tokens.css` a skopíruje sa skriptom `scripts/sync-brand-tokens.sh` v repozitári Mediconect. Nové farby v komponentoch píšte cez triedy `navy`, `navy-dark`, `teal`, `teal-light`, nie cez hex ani predvolené Tailwind odtiene (`cyan-*`, `teal-400`…).

---

## 2026-10-23 – Pás MyMedical na domovskej stránke v palete MyMedical

**Čo sa zmenilo** Pás s odkazom na MyMedical v `MyMedicalStrip` používa farby z brand manuálu pre MyMedical: tmavé navy pozadie #041D2C, tyrkysovú #4CADB6 pre ikonu a odkaz, svetlú tyrkysovú #88D5DB pre text tlačidla a hover, sivú #9FB3BC pre popis. Zmenili sa len triedy v tomto komponente, globálna farba `--color-teal` sa nemení.

**Prečo** MyMedical je spoločný projekt Mediconect a myLife a má vlastnú paletu. Pás bol doteraz v tyrkysovej Mediconectu a nevyzeral ako odkaz na inú značku. Zmena farby zároveň upozorní návštevníka, že ide o iný web.

**Dotknuté súbory** `src/components/MyMedicalStrip.tsx`, `CHANGELOG.md`

**Čo treba doplniť ručne** Nič. Mymedical.sk sa touto zmenou nemení, je mimo tohto repozitára.

**Pozor na** Farby sú zadané ako hodnoty v hranatých zátvorkách (napr. `bg-[#041D2C]`), aby sa nemenila globálna paleta Mediconectu. Ak sa palety zjednotia, treba komponent prepísať na tokeny.

## 2026-10-18 – Výraznejší odkaz na /konzultacia na domovskej stránke

**Čo sa zmenilo** Odkaz na /konzultacia pod hlavnými tlačidlami v úvode domovskej stránky je z obyčajného textu karta s rámikom, nadpisom „Neviete, od čoho začať?“ a šípkou. Pôvodný textový odkaz sa strácal pod dvoma tlačidlami vyššie.

**Prečo** Návštevník, ktorý nevie, ktorá cesta mu sedí, si odkaz na nezáväznú konzultáciu takmer nevšimol. Karta ho robí viditeľným bez toho, aby zmenila poradie alebo text hlavných tlačidiel.

**Dotknuté súbory** `src/app/(marketing)/HomeContent.tsx`

**Pozor na** Karta je `motion.a` s `w-full sm:w-auto`, takže na mobile zaberá celú šírku bez vodorovného posunu stránky.

## 2026-10-18 – Nová nezáväzná konzultácia na /konzultacia

**Čo sa zmenilo** Pridaná stránka /konzultacia s formulárom „Čo dnes najviac riešite?“ (päť volieb). Podľa voľby sa zobrazia 1–2 doplňujúce otázky a až na konci kontakt a súhlas. Nová API trasa /api/konzultacia pošle e-mail na info@ a zapíše žiadosť do CRM ako DOPYT s dvoma novými poliami. Na domovskej stránke pod hlavnými tlačidlami je odkaz na túto stránku. Pôvodný formulár na /kontakt zostáva nezmenený.

**Prečo** Lekár, ktorý nevie, čo presne potrebuje, sa pri dlhom formulári vzdá. Jedna otázka s voľbami ho zavedie k správnej téme a CRM dostane informáciu, čo riešil.

**Dotknuté súbory** src/app/(marketing)/konzultacia/ (page.tsx, Content.tsx), src/components/KonzultaciaFormular.tsx, src/lib/konzultacia.ts (voľby, zdieľané pre web a API), src/app/api/konzultacia/route.ts, src/lib/crm.ts (nové polia `potreba` a `potreba_detail`, posielajú sa len pri vyplnení), src/lib/seo.ts (záznam /konzultacia), src/app/(marketing)/HomeContent.tsx (odkaz).

**Čo treba doplniť ručne** Najprv musí byť aplikovaná Ordevia migrácia 250 (`potreba`, `potreba_detail`) na staging aj produkciu. Kým nie je, odoslanie formulára zapíše žiadosť do CRM bez nových polí zlyhá – treba to nasadiť až po migrácii.

**Pozor na** Polia sa posielajú do CRM len pri vyplnení novej voľby, takže pôvodné formuláre nie sú ovplyvnené aj keby migrácia meškala.

---

## 2026-10-18 – Dopytový formulár: najprv cesta lekára, kontakt na konci

**Čo sa zmenilo** Formulár na /kontakt sa začína otázkou „V ktorej etape sa nachádzate?“ (majiteľ / zamestnaný lekár) a potom „Čo najviac riešite?“ s voľbami podľa etapy. Kontaktná osoba je presunutá na koniec. API `/api/dopyt` prijíma nové polia `etapa` a `situacia`, posiela ich do e-mailu (riadok „Cesta lekára“) aj do Google Sheets.

**Prečo** Lekár v zamestnaní a majiteľ praxe majú iné problémy. Formulár mal pôvodne len marketingové otázky, takže nezamestnaný lekár a majiteľ, ktorý rieši financie, dostali nerelevantné polia. Kontakt je na konci, aby návštevník najprv videl, že riešime jeho situáciu.

**Dotknuté súbory** `src/components/MediconectForm.tsx`, `src/app/api/dopyt/route.ts`.

**Čo treba doplniť ručne** Nič. Ak má CRM dostávať aj etapu, treba to doplniť do mapovania `*_do_crm` (zatiaľ nie je).

**Pozor na** Nové polia sú nepovinné na úrovni API, aby staré klienty formulára fungovali. Formulár ich však vyžaduje.

---

## 2026-10-18 – Úvod: text pre oboje cesty (majiteľ aj zamestnaný lekár)

**Čo sa zmenilo** Nadpis úvodu je teraz „Vy sa venujte medicíne. My vybudujeme a ochránime prax, ktorá funguje.“ Podnadpis hovorí o oboch situáciách: zakladanie praxe, vedenie praxe aj zamestnanie s plánom ďalšieho kroku.

**Prečo** Pôvodný text („Partner lekára v každej fáze kariéry“) bol príliš všeobecný. Lekár, ktorý zakladá prax, a lekár v zamestnaní potrebujú vidieť, že riešime práve ich situáciu. Nový text to hovorí bez čísel a bez sľubov výsledku.

**Dotknuté súbory** `src/app/(marketing)/HomeContent.tsx`.

**Čo treba doplniť ručne** Nič.

**Pozor na** Prepínač „Som majiteľ / Som zamestnaný lekár“ je v sekcii „Cesta lekára“ pod úvodom a nemení sa. Tlačidlá v úvode ostali pôvodné („Bezplatná konzultácia“, „Naše služby“).

---

## 2026-10-17 – Premenovanie daňovej služby

**Čo sa zmenilo** Označenie „Daňové poradenstvo“ v navigácii a odkazoch
sa zmenilo na „Efektívna správa daní“.

**Prečo** Používateľ upravil názov služby.

**Dotknuté súbory** `src/lib/seo.ts`, `src/components/WealthAreas.tsx`,
`src/components/SiteHeader.tsx` a súvisiace stránky správy majetku.

---

## 2026-10-17 – Odkazy na služby v pätičke

**Čo sa zmenilo** Nadpis „Služby“ v pätičke odkazuje na prehľad služieb
na domovskej stránke. Zoznam pod ním zobrazuje hlavné služby v určenom poradí.

**Prečo** Všeobecný odkaz „Služby“ nemá návštevníka presmerovať priamo
na Healthcare marketing.

**Dotknuté súbory** `src/components/SiteFooter.tsx`.

---

## 2026-10-17 – Moderný exteriér polikliniky

**Čo sa zmenilo** Obrázok Kliniky a polikliniky zobrazuje modernú kliniku
zvonku s preskleným vstupom.

**Prečo** Predchádzajúce návrhy interiéru pôsobili nevhodne a zastarano.

**Dotknuté súbory** `public/images/segmenty/kliniky-a-polikliniky.webp`.

---

## 2026-10-17 – Obrázky a interakcie v kartách „Pre koho pracujeme“

**Čo sa zmenilo** Fotografie v šiestich kartách na stránke O nás majú
80 % opacity. Pre kategórie Ambulancie, Kliniky a polikliniky, Kúpele
a wellness a Osobné značky lekárov sú použité nové široké fotografie.
Pri prejdení myšou alebo klávesnicovým fokusom sa fotografia jemne priblíži
a zvýrazní sa odkaz. Karty rešpektujú nastavenie obmedzeného pohybu.

**Prečo** Používateľ navrhol vizuálne oživiť túto sekciu obrázkami
a interaktívnymi prvkami.

**Dotknuté súbory** `src/app/(marketing)/o-nas/Content.tsx`,
`public/images/segmenty/ambulancie.webp`,
`public/images/segmenty/kliniky-a-polikliniky.webp`,
`public/images/segmenty/kupele-a-wellness.webp`,
`public/images/segmenty/osobne-znacky-lekarov.webp`.

---

## 2026-10-17 – Úprava formulácie o symbole Mediconect

**Čo sa zmenilo** Na stránke O nás sa „Preto je aj naším symbolom“ mení
na „Preto je tiež naším symbolom“.

**Prečo** Používateľ spresnil požadované znenie.

**Dotknuté súbory** `src/app/(marketing)/o-nas/Content.tsx`.

---

## 2026-10-17 – Záverečný citát na stránke O nás

**Čo sa zmenilo** Záverečný citát v sekcii O nás hovorí: „Vy sa staráte o naše
zdravie. My sa postaráme o prosperitu vašej lekárskej praxe aj vášho
firemného a rodinného majetku.“

**Prečo** Používateľ dodal nové znenie citátu pre stránku O nás.

**Dotknuté súbory** `src/app/(marketing)/o-nas/Content.tsx`.

---

## 2026-10-17 – Diskrétne prostredie MyMedical na stránke O nás

**Čo sa zmenilo** Text na stránke O nás hovorí, že lekárom, ktorí chcú
starostlivosť pod jednou strechou, umožňujeme diskrétne prostredie
v platforme MyMedical. Odkaz smeruje na existujúcu adresu MyMedical.

**Prečo** Používateľ dodal nové znenie textu pre stránku O nás.

**Dotknuté súbory** `src/app/(marketing)/o-nas/Content.tsx`.

---

## 2026-10-17 – Personál pri štarte ambulancie

**Čo sa zmenilo** Karty služieb na stránkach Štart vlastnej ambulancie
a Business partner uvádzajú popri priestoroch a vybavení aj personál.
Text hovorí o výbere správneho personálu.

**Prečo** Používateľ požiadal 17. 10. 2026 doplniť do obsahu tému
„Priestory, vybavenie a personál“.

**Dotknuté súbory** `src/app/(marketing)/business-partner/start-vlastnej-ambulancie/Content.tsx`,
`src/app/(marketing)/business-partner/Content.tsx`.

---

## 2026-10-17 – Blog: box autora Viktora len s menom a funkciou

**Čo sa zmenilo** Pod článkami PhDr. Víťazoslava Struhára sa v boxe autora
zobrazuje už len fotka, meno a funkcia (Director, Mediconect) – bez
opisného textu. Pole `bio` v `content/authors.ts` je voliteľné; keď chýba,
`AuthorBox` text nevykreslí a obsah boxu zarovná na stred.

**Prečo** Rozhodnutie Viktora 17. 10. 2026 („nechaj iba meno a titul“).

**Dotknuté súbory** `content/authors.ts`, `src/components/blog/AuthorBox.tsx`.

**Pozor na** Box Tomáša Kuchtu má text naďalej – zmena sa týka len Viktora.

---

## 2026-10-17 – Blog SSVPL: mená pod spoločnou fotkou

**Čo sa zmenilo** V článku `/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie`
má spoločná fotka popis s menami a funkciami (zľava MUDr. P. Makara, MPH,
prezident SSVPL; PhDr. V. Struhár, director Mediconect; MUDr. Ľ. Molčan, MSc.
a MUDr. J. Čajka, členovia výboru SSVPL). Mená doplnené aj do `alt`.

**Prečo** Znenie dodal Viktor 17. 10. 2026. Menovaní funkcionári SSVPL
zvyšujú dôveryhodnosť článku.

**Dotknuté súbory** `content/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie.mdx`.

---

## 2026-10-17 – Blog: workshop Ekonomická imunita ambulancie (SSVPL 2026)

**Čo sa zmenilo** Nový článok
`/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie` (kategória
Medzinárodná a odborná spolupráca, formát Z podujatia) o workshope na
47. výročnej konferencii SSVPL (15. – 17. 10. 2026, Horný Smokovec):
tri piliere ekonomickej imunity, 12 oblastí sebahodnotenia, odkaz na online
sebahodnotenie na mymedical.sk, prepojenie na Business partner a Správu
a ochranu majetku, FAQ. Štyri obrázky vo WebP: tri vlastné fotky z konferencie
a slajd „12 oblastí v troch blokoch“ (vyrenderovaný z prezentácie workshopu).

**Prečo** Viktor viedol workshop pre ~30 všeobecných lekárov; článok je
podklad k príspevku na LinkedIne a dopĺňa sériu EUROPREV → EURIPA o domácu
konferenciu. Obsah vychádza výhradne z prezentácie workshopu, programu
konferencie a Viktorovho zadania – žiadne vymyslené čísla ani citáty.

**Dotknuté súbory** `content/blog/ssvpl-konferencia-2026-ekonomicka-imunita-ambulancie.mdx`,
`public/images/blog/ssvpl-2026/*.webp`.

**Pozor na** Fotky so stánkom inej značky a s tretími osobami v popredí
zámerne nie sú použité. Ľudia na spoločnej fotke nie sú menovaní.

---

## 2026-10-16 – MyMedical pás na homepage bez odkazu na prieskum

**Čo sa zmenilo** Z karty „MyMedical – komunita lekárov“ na domovskej stránke
bol odstránený vedľajší odkaz „Prieskum o administratíve“. Karta má teraz
jediný cieľ – „Vstúpiť“ (mymedical.sk).

**Prečo** Rozhodnutie Viktora. Dva odkazy v jednej karte tríštia pozornosť;
karta má viesť do komunity, nie na dotazník.

**Dotknuté súbory** `src/components/MyMedicalStrip.tsx`.

**Pozor na** Prieskum na webe ostáva – odkaz na stránke
`/sluzby/umela-inteligencia-pre-ambulanciu` a v `llms.txt`
(`MYMEDICAL.aiSurveyUrl` v `src/lib/seo.ts` sa preto nemaže).

---

## 2026-10-16 – O nás: príbeh podľa architektúry značky

**Čo sa zmenilo** V úvodnej sekcii stránky `/o-nas`:
- odsek 2 – „rovnako overený prístup očakáva aj od ľudí okolo seba“
  namiesto „rovnakú odbornosť“,
- odsek 3 prepísaný – Mediconect ako Medical Business Partner na štyroch
  pilieroch (založenie a rast, pacienti a marketing, prevádzka a manažment,
  majetok a štruktúra) a členský program MyMedical (odkaz na mymedical.sk),
- nový manifest ako záverečný citát sekcie: „Vy sa staráte o zdravie svojich
  pacientov. My sa postaráme o zdravie vašej praxe aj vášho majetku.“

Nadpis, odsek 1 a citácia ostali bez zmeny. `<title>` stránky už bol
„O nás – Medical Business Partner pre lekárov“ – overené, netreba meniť.

**Prečo** Schválené znenie z architektúry značky (podklad od Viktora).
Pôvodný odsek 3 vymenúval služby, nový ukotvuje príbeh v štyroch pilieroch.

**Dotknuté súbory** `src/app/(marketing)/o-nas/Content.tsx`.

**Pozor na** Pôvodný citát „Od loga až po plnú čakáreň“, ktorý mal manifest
nahradiť, na stránke už nebol – manifest je preto nový citát na konci
úvodnej sekcie (rovnaký štýl ako „Málokto sa pritom pýta…“).

---

## 2026-10-16 – Náhľad pri zdieľaní: nové logo a názov sekcie

**Čo sa zmenilo** Obrázok, ktorý sa ukáže pri zdieľaní odkazu (WhatsApp,
Facebook, LinkedIn), sa generuje pri builde pre každú sekciu zvlášť: nové logo
z hlavičky webu (holubica, „medical business partner“) a pod ním názov sekcie –
Správa a ochrana majetku lekára, Business partner pre ambulancie, Healthcare
marketing; ostatné stránky majú len logo. Rozmer 1200 × 630.

**Prečo** Viktor poslal odkaz na Lifestyle Property a náhľad ukazoval staré
logo s textom „Strategický partner pre zdravotníctvo“ – celý web používal jeden
statický `public/og-image.png`, ktorý pri zmene loga nikto nevymenil. Na
stránkach o majetku navyše „zdravotníctvo“ nesedí s obsahom.

**Dotknuté súbory** `src/lib/og.ts` (nový – sekcie a prefixy ciest),
`src/app/og/[sekcia]/route.tsx` (nový – generovanie PNG), `src/lib/seo.ts`
(`ogImageFor()`, `metadataFor()`), `src/app/layout.tsx`,
`src/app/(marketing)/blog/[slug]/page.tsx`. Popis v [SEO.md](SEO.md#náhľadový-obrázok-pri-zdieľaní-open-graph).

**Čo treba doplniť ručne** Po nasadení obnoviť náhľad vo
[Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
(„Scrape Again“ – platí aj pre WhatsApp) pre adresy, ktoré sa už zdieľali.

**Pozor na** WhatsApp si náhľad pamätá – v chate, kde odkaz už bol, sa starý
obrázok môže ukazovať ďalej. Overovať novým zdieľaním (prípadne s `?v=2` na konci adresy).

---

## 2026-10-14 – Štart vlastnej ambulancie: financovanie a rast kmeňa

**Čo sa zmenilo** Krok „Otvorenie“ obsahuje aj financovanie vybavenia
a priestorov; služba „Prví pacienti“ dopĺňa nábor nových pacientov a rast
kapitačného kmeňa.

**Prečo** Pripomienka Viktora – pri štarte praxe sú financovanie a rast
kmeňa kľúčové témy, ktoré text vynechával.

---

## 2026-10-14 – Podstránky pilierov: priesvitnejšie fotky

**Čo sa zmenilo** Fotka pod úvodným textom v šablóne `PillarPage` má
`opacity-80` – rovnako ako fotky v kartách oblastí. Platí pre všetky
podstránky Business partner a Správa a ochrana majetku.

**Prečo** Viktor: „aj podstránky" – jednotný, stlmený vzhľad fotiek v tmavom dizajne.

---

## 2026-10-14 – Karty oblastí: priesvitnejšie fotky, nová fotka benefitov

**Čo sa zmenilo** Fotky v kartách oblastí (`AreaGrid` – prehľad Business
partner aj Správa a ochrana majetku) majú `opacity-80` (o 20 % priesvitnejšie).
Fotka Zamestnanecké benefity: kľúče medzi tmavými modelmi domov (Unsplash
1743486120850-ab4c8581897a) namiesto darčekových krabíc.

**Prečo** Viktor: darčekové krabice nepôsobili vhodne a fotky v kartách majú
byť výraznejšie stlmené do tmavého dizajnu webu.

---

## 2026-10-14 – Business partner: Zamestnanecké benefity + nová fotka Štart

**Čo sa zmenilo**
- Nová podstránka `/business-partner/zamestnanecke-benefity` (šablóna `PillarPage`)
  a 7. karta v prehľade Business partner, položka v menu, záznam v `ROUTES`
  (sitemap, llms.txt, drobčeky, footer) a voľba „Benefity pre zamestnancov"
  vo formulári (`src/lib/zaujmy.ts`).
- Obsah: program výhod, ktorý vedenie kliniky alebo ambulancie ponúka
  zamestnancom – bývanie a nehnuteľnosti (TUreality), bankové produkty,
  poistenie, dôchodok a sporenie, finančné vzdelávanie, pomoc pri poistnej
  udalosti. Na stránke je `FINANCE_DISCLOSURE`.
- Štart vlastnej ambulancie: fotka kľúča vo dverách namiesto lekára
  (Unsplash 1677951570313-b0750351c461), nový alternatívny text.
- Fotka benefitov: darčekové krabice (Unsplash 1674620213535-9b2a2553ef40).

**Prečo** Viktor schválil koncepciu 14. 10. 2026 – benefity sú nástroj na
udržanie a nábor personálu pre majiteľov kliník. Pri Štarte: fotky bez
lekárov a postáv, keď téma nie je o ľuďoch.

**Pozor na** Na web nepatria konkrétne zľavy, úspory ani sadzby z letáku
TUreality („úspora až …", „100 % kúpnej ceny", „za 15 minút") ani veta
o exkluzivite („len cez nás"). Menovaní sú iba myLife a TUreality; banky
a poisťovne (mBank, Kooperativa, Colonnade…) len všeobecne, kým nie je ich
súhlas s použitím značky. Oblasť „zdravie a voľný čas" sa doplní až
s reálnymi partnermi.

**Dotknuté súbory** `src/app/(marketing)/business-partner/zamestnanecke-benefity/*`,
`src/components/BusinessPartnerAreas.tsx`, `src/components/SiteHeader.tsx`,
`src/lib/seo.ts`, `src/lib/zaujmy.ts`,
`src/app/(marketing)/business-partner/start-vlastnej-ambulancie/Content.tsx`,
`public/images/business-partner/{zamestnanecke-benefity,start-vlastnej-ambulancie}.webp`.

---

## 2026-10-14 – Business partner: fotky bez lekárov pri biznisových témach

**Čo sa zmenilo** Nové fotky kariet a podstránok Efektívna a zisková ambulancia
(graf a prehľad čísel na notebooku, Unsplash 1551288049-bebda4e38f71) a
Obchodné partnerstvo (dielik skladačky zapadajúci na miesto, Unsplash
1605712916066-e143c317df72 – nahradil fotku stretnutia ľudí),
upravené alternatívne texty.

**Prečo** Viktor: „nemusia byť všade lekári na obrázkoch“ a „nedávaj tam furt
lekárov a postavy, nejaký iný námet“ – pri biznisových
témach (ekonomika, partnerstvo) majú fotky ukazovať tému, nie zdravotníkov.

---

## 2026-10-14 – Štart vlastnej ambulancie: nová fotka

**Čo sa zmenilo** Fotka karty a podstránky Štart vlastnej ambulancie
(`public/images/business-partner/start-vlastnej-ambulancie.webp`) – mladý lekár
vo svojej ambulancii namiesto prázdnej miestnosti, ktorá nepôsobila ako
ambulancia. Upravený aj alternatívny text.

**Prečo** Pripomienka Viktora – pôvodná fotka pôsobila ako toaleta.

**Fotka** Unsplash 1758691463333-c79215e8bc3b (rovnaká séria ako fotka
Predaj kmeňa a praxe – mladý lekár začína, skúsený odovzdáva).

---

## 2026-10-14 – Správa majetku: plný názov partnera v nadpise

**Čo sa zmenilo** Nadpis sekcie partnera: „V spolupráci so spoločnosťou MyLife
Slovensko a.s.“ (predtým bez „a.s.“), `sprava-a-ochrana-majetku/Sections.tsx`.

**Prečo** Pokyn Viktora – uviesť plný názov spoločnosti. Zápis „MyLife“ (bez
medzery) je rovnaký ako v povinnom texte o NBS (`FINANCE_DISCLOSURE`).

---

## 2026-10-14 – Business partner: Efektívna a zisková ambulancia; Predaj kmeňa a praxe

**Čo sa zmenilo**
- Nová podstránka `/business-partner/efektivna-a-ziskova-ambulancia`
  (audit prevádzky, ekonomika, cenník a doplnkové služby, vyťaženie hodín a
  prístrojov, procesy a role, nábor, administratíva a GDPR, databáza, mesačný
  prehľad čísel). Položka v menu, karta v prehľade (teraz šesť oblastí),
  možnosť „Efektívnejšia a ziskovejšia prevádzka“ vo formulári.
- Podsekcia „Predaj kmeňa a prevádzky“ premenovaná na „Predaj kmeňa a praxe“,
  nová adresa `/business-partner/predaj-kmena-a-praxe`. Stará adresa trvalo
  presmeruje (308) v `next.config.mjs`. Premenovaná aj fotka.

**Prečo** Pokyny Viktora 14. 10. 2026. Obsah z architektúry značky (pilier
Prevádzka a manažment) a brožúry MyMedical (stabilná ambulancia, databáza
ako aktívum), bez sľubov konkrétneho rastu tržieb.

**Fotka** Unsplash 1606318313647-137d1f3b4d3c.

---

## 2026-10-14 – Správa majetku: Lifestyle Property a nehnuteľnosti

**Čo sa zmenilo**
- Nová podstránka `/sprava-a-ochrana-majetku/lifestyle-property` (PillarPage,
  záznam v `ROUTES`, položka v menu, šiesta karta v `WealthAreas`).
- Obsahuje porovnanie „Len slovenský realitný trh vs. globálne rozložené
  nehnuteľnosti“ (6 hľadísk) a sekciu „Dva svety, jedna investícia“
  (Lifestyle + Property).
- Formulár úvodného rozhovoru: možnosť „Nehnuteľnosť v zahraničí (Lifestyle Property)“.

**Prečo** Pokyn Viktora – sekcia Lifestyle Property a obsah o nehnuteľnostiach
z brožúry MyMedical (str. 30–33).

**Pozor na** Z brožúry sa zámerne neprevzali výnosy a rast cien v percentách,
cenová tabuľka, počet slnečných dní, konkrétne letecké linky ani latinské
claimy (pravidlo: žiadne sľuby výnosov, čísla bez zdroja). Stránka uvádza, že
výnosy nie sú garantované a vývoj v minulosti nie je zárukou budúcnosti.

**Fotka** Unsplash 1593331808946-3c61b7e65c78, `public/images/sprava-majetku/lifestyle-property.webp`.

---

## 2026-10-14 – Business partner: Správa podnikateľských rizík; text kroku Diagnóza

**Čo sa zmenilo**
- Nová podstránka `/business-partner/sprava-podnikatelskych-rizik` (PillarPage,
  záznam v `ROUTES`, položka v menu Business partner, piata karta v prehľade
  `BusinessPartnerAreas`, možnosť „Poistenie a riziká ambulancie“ vo formulári).
- Úvod, krok „Diagnóza“ v sekcii Ako spolupracujeme: „Na základe detailnej
  analýzy vašej situácie pripravíme audit aktuálneho stavu a východiská pre
  ďalší postup.“ Krok „Implementačný plán“: „Podľa priorít a vašich zámerov
  nastavíme strategický plán a cez postupné kroky dohodneme jeho implementáciu.“
  Krok „Dlhodobá starostlivosť“: „Pravidelné konzultácie, merateľné výsledky a
  dlhodobá starostlivosť vám prinesú viac pokoja, nové možnosti a ekonomický
  rast vašej praxe.“
- Úvod, Ako spolupracujeme: fotky na pozadí kariet výraznejšie (opacity 20 % →
  70 %, bez prelínania), tmavý prechod zdola drží čitateľnosť textu, čísla krokov jasnejšie.

**Prečo** Pokyny Viktora 14. 10. 2026. Obsah rizík z brožúry MyMedical
(„Poistenie a ochrana majetku“, str. 16–17) a architektúry značky
(poistenie zodpovednosti, právna ochrana, GDPR).

**Pozor na** Poistenie je finančná služba – stránka zobrazuje
`FINANCE_DISCLOSURE` a uvádza, že poistenie sprostredkúva licencovaný partner.
Latinský claim z brožúry („Securitas sine lacunis“) sa nepreberal – latinské
claimy patria len MyMedicalu.

**Fotka** Unsplash 1758691462848-ba1e929da259, `public/images/business-partner/`.

---

## 2026-10-14 – Správa a ochrana majetku rozdelená na päť podsekcií

**Čo sa zmenilo**
- Nové podstránky (šablóna `PillarPage`, záznamy v `ROUTES`, rodič `/sprava-a-ochrana-majetku`):
  `architektura-majetku`, `holdingova-struktura`, `nadacne-a-zverenecke-schemy`,
  `danove-poradenstvo`, `pravne-sluzby`.
- Sekcia „Štruktúra majetku“ (schéma + princípy) sa presunula z prehľadu na
  Architektúru majetku (`StructureSection` je teraz v `Sections.tsx`), sekcia
  Holdingová štruktúra (`HoldingSection`) na podstránku Holdingová štruktúra.
- Prehľad: mriežka piatich oblastí s fotkou a ikonou (`src/components/WealthAreas.tsx`),
  ikony pri službách.
- Spoločná mriežka oblastí `src/components/AreaGrid.tsx` (používa ju aj
  Business partner; nepárna posledná karta je cez celú šírku).
- Menu: Správa a ochrana majetku je rozbaľovacia (Prehľad + päť podsekcií).
  Kvôli šírke sa zúžili okraje položiek menu (overené 1360–1920 px).
- Formulár úvodného rozhovoru: možnosti „Nadácia a prenos majetku na deti“ a
  „Daňové a právne poradenstvo“.

**Prečo**
Pokyn Viktora: podsekcie Architektúra majetku (vrátane obsahu Štruktúra
majetku), Holdingová štruktúra, Nadačné a zverenecké schémy, Daňové
poradenstvo, Právne služby.

**Pozor na**
- Daňové a právne služby poskytujú výhradne daňový poradca (člen SKDP) a
  advokáti – texty to uvádzajú, Mediconect koordinuje. Pri úpravách textov to
  zachovať (architektúra značky, pravidlo 1).
- Nadačné a zverenecké schémy: web zámerne netvrdí nič o konkrétnej právnej
  úprave – vhodnosť a prípustnosť formy posudzuje advokát.

**Fotky** (Unsplash, licencia Unsplash), `public/images/sprava-majetku/`:
architektúra 1775163024488-e88e4a71179f, holding 1621831337128-35676ca30868,
nadácie 1756982477754-2c05a288f4db (orezaná na šírku), dane
1626266061368-46a8f578ddd6, právne 1758518731462-d091b0b4ed0d.

---

## 2026-10-13 – Business partner: text o NBS podľa Správy majetku

**Čo sa zmenilo** Prehľad Business partner a podstránky Financovanie podnikania
a Obchodné partnerstvo zobrazujú dole `FINANCE_DISCLOSURE` (podriadený finančný
agent NBS 287404, spolupráca s MyLife Slovensko a.s., garant UNIVERSAL maklérsky
dom a.s., NBS 3389) namiesto kratšieho `FINANCING_DISCLOSURE`.

**Prečo** Pokyn Viktora – jednotné znenie s Správou a ochranou majetku.
Viktor zároveň schválil zverejnenie programu Mediconect Štart s menšinovým
podielom a opciou.

**Dotknuté súbory** `src/app/(marketing)/business-partner/**/Content.tsx`, `CLAUDE.md`.

---

## 2026-10-13 – Business partner rozdelený na štyri podsekcie, fotky a ikony

**Čo sa zmenilo**
- Nové podstránky piliera Business partner (šablóna `PillarPage`, záznamy v `ROUTES`):
  - `/business-partner/start-vlastnej-ambulancie`
  - `/business-partner/financovanie-podnikania` (s `FINANCING_DISCLOSURE`)
  - `/business-partner/obchodne-partnerstvo` (sieť ambulancií, program Mediconect Štart)
  - `/business-partner/predaj-kmena-a-prevadzky`
- Prehľad `/business-partner`: nová mriežka „Štyri oblasti“ s fotkou, ikonou a
  odkazom (`src/components/BusinessPartnerAreas.tsx`), ikony pri službách.
  Diagram „Cesta k otvoreniu“ sa presunul na podstránku Štart vlastnej ambulancie.
- Menu: Business partner je rozbaľovací (Prehľad + štyri podsekcie).
- `PillarPage`: voliteľná fotka pod úvodným textom (`image`) a ikona pri službe (`icon`).
- Odkazy v diagrame piliera (`PartnerDiagram`) vedú na nové podstránky.
- Formulár úvodného rozhovoru: nová možnosť „Vstup do siete Mediconect (program Štart)“.

**Prečo**
Viktor: rozčleniť Business partner na Štart vlastnej ambulancie, Financovanie
podnikania, Obchodné partnerstvo a Predaj kmeňa a prevádzky, a doplniť ikony a
obrázky, „nech to nie je iba o textoch“.

**Zdroj obsahu**
Architektúra značky v3 (pilier 1, program Mediconect Štart) a brožúra Systém
Mediconect. Bez čísel, sadzieb a sľubov; podmienky podielu a opcie sa podľa
podkladov nastavujú individuálne s advokátom – na webe sa neuvádzajú.

**Fotky** (Unsplash, licencia Unsplash – bezplatné komerčné použitie),
`public/images/business-partner/`: štart 1665231795856-769fb08a90bc,
financovanie 1681505531034-8d67054e07f6, partnerstvo 1745420052490-285dbfa1cf4d,
predaj 1758691461513-88a0aef72160. Pri reálnom fotení ich nahradiť vlastnými.

**Pozor na**
Texty o programe Mediconect Štart (menšinový podiel, opcia) vychádzajú z
architektúry značky – pred prvým lekárom v programe overiť s advokátom, že web
zodpovedá zmluve.

---

## 2026-10-13 – Väčšie logo, výraznejšie menu, nadpis Cesty lekára

**Čo sa zmenilo** Menu v hlavičke: jasnejší a tučnejší text, tenké
oddeľovače medzi sekciami, pri prejdení myšou jemné podfarbenie a sekcia,
na ktorej návštevník práve je, je zvýraznená tyrkysovou (Viktor: položky
„splývajú“). Nadpis sekcie Cesta lekára na úvode je „V ktorej etape sa
nachádzate vy?“ (predtým „V ktorej fáze ste vy?“, `src/components/CestaLekara.tsx`).
Logo Mediconect v hlavičke je o 20 % väčšie (45 → 54 px,
na veľkých obrazovkách 50 → 60 px). Hlavička je spoločná, platí na všetkých stránkach.

**Prečo** Požiadavka Viktora – logo na úvodnej stránke pôsobilo malé.

**Dotknuté súbory** `src/components/SiteHeader.tsx`.

**Pozor na** Menu sa pri šírke 1366 px stále zmestí do jedného riadku (overené),
ďalšie zväčšenie loga by ho mohlo zalomiť.

---

## 2026-10-13 – Úvod: výzva na rozhovor podľa štyroch pilierov, výber záujmov vo formulári

**Čo sa zmenilo**
- Záverečná výzva na úvodnej stránke (#kontakt): nadpis „Vaša prax si zaslúži …“
  strieda štyri slová podľa pilierov (pevné základy, správnych pacientov, menej
  administratívy, chránený majetok), nový popis a tlačidlo „Vybrať, s čím
  potrebujem pomôcť“.
- Formulár úvodného rozhovoru (`ContactModal`) má na začiatku výber „S čím vám
  môžeme pomôcť?“ – 13 možností v štyroch skupinách podľa pilierov
  (`src/lib/zaujmy.ts`). Voľný text je už iba nepovinný doplnok.
- Vybrané možnosti idú do e-mailu o dopyte aj do CRM Ordevia (zoznam služieb
  pri kontakte a v úlohe „Zavolať do 24 h“).
- E-mail z kontaktného formulára: predmet po slovensky („Nový dopyt z webu
  mediconect.sk“) a texty od návštevníka sa vkladajú ošetrené, nemôžu do
  e-mailu vložiť odkaz ani HTML.

**Prečo**
Viktor: text výzvy mal hovoriť len o marketingu („viditeľnosť, prezentáciu“),
hoci úvodná stránka predstavuje štyri oblasti. Lekár má hneď vybrať, čo ho
zaujíma (vlastná ambulancia, kapitácia, AI…), aby sa prvý rozhovor dal
pripraviť a v CRM bolo vidieť, o čo ide.

**Dotknuté súbory**
`src/app/(marketing)/HomeContent.tsx`, `src/components/ContactModal.tsx`,
`src/lib/zaujmy.ts` (nový), `src/app/api/contact/route.ts`.

**Pozor na**
Znenie možností v `src/lib/zaujmy.ts` sa ukladá do CRM. Pri zmene znenia budú
staré a nové kontakty mať rozdielne texty – meniť len s dôvodom.

---

## 2026-10-13 – Úvod: štyri piliere naraz viditeľné, Ordevia iba na vlastnej stránke

**Čo sa zmenilo**
- Portfólio „Štyri oblasti. Jeden partner." na úvodnej stránke: piliere sa samy
  striedajú každých 5 s, pod kartou je prepínač so všetkými štyrmi názvami,
  piliere sa dajú vybrať aj kliknutím a klávesnicou. Pri prejdení myšou
  striedanie zastane; pri zapnutom obmedzení animácií v systéme sa nestriedajú.
- Všetky štyri karty sú v HTML naraz (viditeľná je iba aktívna) – predtým bol
  v kóde stránky len prvý pilier.
- Sekcia Ordevia Connect z úvodnej stránky odstránená. Rovnaký obsah má stránka
  `/sluzby/webova-aplikacia-ordevia` a tlačidlo Ordevia v hlavičke.

**Prečo**
Viktor: „prečo tu ukazuje iba 1 pilier?" – karta sa menila len pri prejdení
myšou nad ikonou, čo návštevník nevedel; zvyšné tri piliere nevideli ani
vyhľadávače. Ordevia podľa architektúry značky patrí do vlastnej karty, nie
medzi piliere Mediconectu na úvode.

**Dotknuté súbory**
`src/components/ServicesNebula.tsx`, `src/app/(marketing)/HomeContent.tsx`, `ORDEVIA.md`.

**Pozor na**
`src/components/OrdeviaShowcase.tsx` sa nikde nepoužíva; súbor ostal (nemaže sa
bez súhlasu).

---

## 2026-10-13 – Formuláre webu idú do CRM Ordevia

**Čo sa zmenilo**
- Dopyt (`/api/dopyt`), kontaktný formulár (`/api/contact`) a newsletter
  „Zákulisie úspešných ambulancií“ (`/api/newsletter`) zapisujú do CRM
  Ordevia (workspace Mediconect) cez spoločnú funkciu `src/lib/crm.ts`.
- Web už priamo nevolá SmartEmailing. Do SmartEmailingu posiela kontakty
  so súhlasom nočná synchronizácia Ordevie (zoznam 83 newsletter, 84 formulár).
- E-mail o dopyte cez Resend a zápis do Google Sheets ostávajú bez zmeny.

**Prečo**
Newsletter vracal chybu – SmartEmailing odmietal prihlasovacie údaje z Vercelu.
Viktor rozhodol, že dopyty majú ísť do CRM a SmartEmailing sa iba
synchronizuje. Ordevia je jediný zdroj pravdy o kontaktoch aj súhlasoch.
Zároveň sa tým odstránilo, že dopyt bez marketingového súhlasu sa doteraz
zapisoval priamo do zoznamu SmartEmailingu.

**Ako to funguje**
Web vloží riadok do tabuľky `web_mediconect_formular` (verejný publishable
kľúč, rola anon smie iba vkladať). Trigger v databáze založí alebo doplní
kontakt, zaradí ho do skupiny zoznamu, zapíše aktivitu, pri dopyte
a kontakte vytvorí úlohu „Zavolať do 24 h“ a súhlas zapíše do evidencie
súhlasov. Text správy sa do CRM neukladá – je iba v e-maile.

**Dotknuté súbory**
`src/lib/crm.ts` (nový), `src/app/api/newsletter/route.ts`,
`src/app/api/dopyt/route.ts`, `src/app/api/contact/route.ts`, `.env.example`.

**Čo treba doplniť ručne**
- V Ordevii musí byť v produkcii aplikovaná migrácia 232
  (`Mediconect-sk/Ordevia`, PR #2824, issue #2822). **Tento PR zlúčiť až po
  nej** – inak newsletter vráti chybu a dopyty sa do CRM nezapíšu
  (e-mail o dopyte príde aj tak).
- Premenné `SMARTEMAILING_*` vo Verceli sa dajú neskôr odstrániť.

**Pozor na**
- Znenia súhlasov v `src/lib/crm.ts` musia zodpovedať textu pri checkboxe.
  Pri zmene textu na webe zmeňte aj konštantu – do evidencie súhlasov sa
  ukladá presné znenie.
- Volný text správy do `zapisDoCrm` neposielať (zdravotné údaje do CRM nepatria).

---

## 2026-10-13 – SmartEmailing: chyba prihlásenia, logy bez kľúčov

**Čo sa zistilo**

- Newsletter v produkcii vracia chybu – SmartEmailing odpovedá
  `Authentication Failed` (log Vercel, 13. 10. 2026 20:28). Prihlasovacie
  meno alebo API kľúč v premenných `SMARTEMAILING_USERNAME` /
  `SMARTEMAILING_API_KEY` sú neplatné.
- Rovnaké údaje používajú aj formuláre `/api/dopyt` a `/api/contact` – tie
  e-mail cez Resend odošlú, ale kontakt do SmartEmailingu nezapíšu.

**Čo sa zmenilo**

- `/api/dopyt` a `/api/contact` pri chýbajúcej premennej už nevypisujú
  hodnoty (vrátane API kľúča) do logov, len či je premenná nastavená.

**Prečo**

API kľúč v logoch je bezpečnostné riziko – logy vidí každý s prístupom
k projektu na Verceli.

**Čo treba doplniť ručne**

- Vo Verceli nastaviť platné `SMARTEMAILING_USERNAME` (prihlasovací e-mail
  do SmartEmailingu) a `SMARTEMAILING_API_KEY` (SmartEmailing → nastavenia
  účtu → API) a znovu nasadiť.

**Dotknuté súbory**

`src/app/api/dopyt/route.ts`, `src/app/api/contact/route.ts`.

---

## 2026-10-13 – FAQ a dopyt presunuté do Healthcare marketingu, bez sekcie „Kontaktný partner"

**Čo sa zmenilo**

- **FAQ** („Často kladené otázky", 3 kategórie) a výzva **„Vyplňte
  nezáväzný dopyt"** s formulárom presunuté z domovskej stránky na `/sluzby`
  (`src/components/MarketingFaqInquiry.tsx`, kotvy `#faq`, `#dopyt`).
  Súbor otázok presunutý do `src/app/(marketing)/sluzby/faq.ts`, FAQPage
  schema sa generuje na `/sluzby`.
- Odkazy „Dopyt" v menu Healthcare marketing a na `/kontakt` vedú na
  `/sluzby#dopyt`.
- Z domovskej stránky odstránená sekcia **„Váš kontaktný partner"**
  (Tomáš Kuchta) aj jej `Person` schema.
- Domovská stránka ponecháva všeobecnú výzvu „Rezervovať termín stretnutia"
  a newsletter.

**Kontrola newslettera „Zákulisie úspešných ambulancií"**

- Formulár posiela e-mail na `/api/newsletter` → SmartEmailing
  (`/api/v3/import`, zoznam `SMARTEMAILING_LIST_ID`, stav „confirmed").
- V produkcii (Vercel) sú nastavené `SMARTEMAILING_USERNAME`, `_API_KEY`,
  `_LIST_ID`. Overenie odoslaním skutočného kontaktu sa nerobilo (zapísal
  by sa do zoznamu).

**Prečo**

FAQ aj dopyt sa týkajú len marketingu; domovská stránka predstavuje
Mediconect ako Medical Business Partner so štyrmi piliermi.

**Dotknuté súbory**

`src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/page.tsx`,
`src/app/(marketing)/sluzby/{Content,page,faq}.tsx|ts`,
`src/components/MarketingFaqInquiry.tsx`, `src/components/SiteHeader.tsx`,
`src/app/(marketing)/kontakt/Content.tsx`.

**Pozor na**

- Newsletter ukladá kontakty rovno ako „confirmed" (bez potvrdzovacieho
  e-mailu, tzv. double opt-in).

---

## 2026-10-13 – Správa majetku: sebahodnotenie „Ekonomická imunita ambulancie"

**Čo sa zmenilo**

- Na `/sprava-a-ochrana-majetku#ekonomicka-imunita` nová sekcia
  (`ImmunityCheck` v `Sections.tsx`) s osmi oblasťami sebahodnotenia
  a tlačidlom „Spustiť sebahodnotenie".
- Odkaz `MYMEDICAL.economicImmunityUrl` v `src/lib/seo.ts`
  (https://www.mymedical.sk/dotazniky/financna_imunita).
- Z menu mymedical.sk sa položka „Ekonomická imunita" odstraňuje
  (samostatný PR v repozitári anketa-lekari).

**Prečo**

Sebahodnotenie patrí k téme správy a ochrany majetku – na mediconect.sk
oslovuje lekárov presne tam, kde riešia ochranu majetku a rezervy.

**Dotknuté súbory**

`src/app/(marketing)/sprava-a-ochrana-majetku/{Sections,Content}.tsx`, `src/lib/seo.ts`.

**Pozor na**

- Samotný dotazník (otázky, súhlas, potvrdenie, ukladanie do Supabase) ďalej
  beží na mymedical.sk – mediconect.sk naň len odkazuje. Adresa dotazníka sa
  nesmie zmeniť bez úpravy `economicImmunityUrl`.

---

## 2026-10-13 – Grafické prvky a fotky namiesto „steny textu"

**Čo sa zmenilo**

- **Fotky na 6 stránkach „Pre koho"** – široký pás pod nadpisom
  (`src/components/SegmentBanner.tsx`, `public/images/segmenty/*.webp`),
  stlmený ako koláž na domovskej stránke. Zdroj: Unsplash (licencia
  Unsplash – bezplatné komerčné použitie, bez uvádzania autora), ID:
  ambulancie 1758691461888-b74515208d7a, kliniky 1719934398679-d764c1410770,
  diagnostika 1630959305790-4c956ce6c0b6, kúpele 1729003702131-51807464dcec,
  osobné značky 1612349317150-e413f6a5b16d, doplnkové služby 1723433892471-62f113c8c9a0.
- **Graf prípadovej štúdie** (`CaseStudyChart.tsx`) – doručenosť a otvorenosť
  ako pruhy, rezervácie pred/po ako stĺpce (index 100 → 142) – na Databáze
  pacientov a E-mail marketingu.
- **Pás fotiek z konferencií** (`ConferenceStrip.tsx`) na Healthcare
  marketingu – Madrid a Cartagena, odkazy na články.
- **Schéma procesu** (`FlowDiagram.tsx`): na Business partner „Od rozhodnutia
  po prvého pacienta" (6 krokov), na CRM a automatizáciách „Automatizácia,
  ktorá pracuje za vás" (5 krokov v cykle).
- **Správa majetku:** nad štyrmi fázami ilustračná krivka rastu (bez mierky
  a čísel); sekcia „Do hĺbky" ako 4 záložky namiesto 4 dlhých kariet (obsah
  ostáva v HTML, skryté sú len neaktívne panely).
- **Formulár dopytu:** odstránené „80+ lekárov a zariadení" a „75 % vyššia
  zapamätateľnosť značky" (bez overeného zdroja); ostáva „100 %
  transparentné výsledky".

**Prečo**

Audit 22 stránok: 15 z nich nemalo žiadnu fotku ani grafiku, web pôsobil ako
stena textu. Čísla a procesy sú teraz obrázkom, ktorý sa prečíta za pár sekúnd.

**Dotknuté súbory**

`src/components/{SegmentBanner,CaseStudyChart,ConferenceStrip,FlowDiagram}.tsx`,
`src/components/MediconectForm.tsx`, stránky `pre-koho/*`, `sluzby/*`,
`business-partner`, `sprava-a-ochrana-majetku/Sections.tsx`, `public/images/segmenty/`.

**Čo treba doplniť ručne**

- Vlastné fotky z práce (konzultácia, tím) pre O nás, Business partner a Kontakt.
- Ukážky realizovaných webov klientov – až so súhlasom klientov.

**Pozor na**

- Čísla v `CaseStudyChart` musia ostať zhodné s prípadovou štúdiou v blogu.
- Krivka rastu na Správe majetku je zámerne bez osí a hodnôt – nesmie
  pôsobiť ako sľub výnosu.

---

## 2026-10-13 – Správa majetku: spolupráca s MyLife Slovensko a osobný kontakt

**Čo sa zmenilo**

- Na `/sprava-a-ochrana-majetku` nová sekcia `#mylife` (`MyLifePartner`
  v `Sections.tsx`): logo MyLife (`public/images/partneri/mylife-logo.svg`,
  z mylife.sk, prefarbené na svetlú verziu pre tmavé pozadie), text
  o spolupráci, „viac ako 160 miliónov eur majetku klientov" pod správou
  MyLife a odkaz na www.mylife.sk.
- Osobná karta PhDr. Víťazoslava Struhára podľa predposlednej strany
  brožúry MyMedical: fotka (`public/images/tim/viktor-struhar-kancelaria.webp`),
  „27 rokov skúseností. Jediný cieľ: rast vášho majetku." a text – bez
  osobných kontaktov (telefón, e-mail ani adresa sa neuvádzajú, pokyn Viktora).
- V texte karty je údaj 160 mil. € (brožúra uvádzala 125 mil. €) – podľa
  pokynu Viktora z 13. 10. 2026.

**Prečo**

Spolupráca s MyLife je zákonný rámec finančných služieb Mediconectu
a konkrétna osoba s praxou buduje dôveru viac než všeobecný text.

**Dotknuté súbory**

`src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`,
`src/app/(marketing)/sprava-a-ochrana-majetku/Content.tsx`,
`public/images/partneri/mylife-logo.svg`, `public/images/tim/viktor-struhar-kancelaria.webp`.

**Pozor na**

- Údaj 160 mil. € aktualizovať pri zmene objemu (text karty aj riadok pri logu).
- Z fotky je orezaný spodný okraj so značkou nástroja na úpravu obrázkov.

---

## 2026-10-13 – Správa a ochrana majetku: texty z brožúry MyMedical

**Čo sa zmenilo**

Na `/sprava-a-ochrana-majetku` pribudli sekcie s textami z brožúry
„MyMedical koncepcia" (Canva DAHXUeLUP4c), súbor
`src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx`:

- **Architektúra majetku** – „Nie lepší podielový fond" + rebríček úrovní
  Retail → Affluent → Private banking → Wealth management.
- **Holdingová štruktúra** – prevádzka vs. ochrana, kedy je holding
  nevyhnutnosťou, tri istoty (ochrana, daňová efektivita s § 13c,
  nástupníctvo a exit).
- **Štyri fázy budovania majetku** – prípravná, akumulačná, rastová, ochranná.
- **Do hĺbky** – poistenie a ochrana majetku, financovanie a úvery,
  geografická diverzifikácia, prenos majetku na ďalšie generácie.
- **Citát** „Diagnostika. Analýza. Plán. Rovnako ako v medicíne."
- Princípy Ochrana / Rast / Kontinuita doplnené podľa brožúry.

**Prečo**

Stránka mala len základný prehľad. Brožúra obsahuje overené, vecné texty,
ktoré vysvetľujú prístup – web tak hovorí rovnako ako obchodný materiál.

**Dotknuté súbory**

`src/app/(marketing)/sprava-a-ochrana-majetku/Sections.tsx` (nový),
`src/app/(marketing)/sprava-a-ochrana-majetku/Content.tsx`.

**Pozor na**

- Z brožúry sa zámerne **nepreberajú**: konkrétne výnosy (4–6 %, 7–9 %,
  7+ %, 6–8 %), investičné certifikáty s „garanciou", mená fondov a
  partnerov, Costa del Sol, latinské claimy (patria len MyMedicalu),
  sľuby „zníženého úroku" a „výnimiek" v bankách a čísla o správe kapitálu
  (130 / 125 mil. € – v brožúre sa líšia). Pravidlo: výnosy sa na webe
  nesľubujú.
- Daňové tvrdenia sú formulované „pri splnení podmienok zákona" a „vždy
  s daňovým poradcom".

---

## 2026-10-13 – Business partner: úprava textov v diagrame

**Čo sa zmenilo**

- V diagrame „Ako to do seba zapadá" (`PartnerDiagram.tsx`) odstránený text
  „MyMedical · osobný partner" (desktop aj mobil); stred „Lekár a jeho
  rodina" už nie je odkaz na MyMedical.
- Spojnica „Štart · Benefit · Sieť" → „Štart vlastnej ambulancie".
- Spojnica „Rodina · nástupca" → „Generačný prenos / predaj praxe", vedie
  na `/business-partner#co-robime` (generačná výmena je služba piliera 1).

**Prečo**

Rozhodnutie Viktora – diagram na stránke Business partner hovorí jazykom
majiteľa ambulancie, bez odkazu na členský program.

**Dotknuté súbory**

`src/components/PartnerDiagram.tsx`.

---

## 2026-10-13 – Informácia o NBS: nové znenie, len na Správe majetku

**Čo sa zmenilo**

- `FINANCE_DISCLOSURE` v `src/lib/seo.ts` má nové znenie: „Mediconect je
  podriadený finančný agent s reg. č. NBS 287404. Spolupracuje pri správe
  klientskeho majetku a sprostredkovaní finančných služieb so spoločnosťou
  MyLife Slovensko a.s., pod garantom UNIVERSAL maklérsky dom a.s., reg. č.
  NBS 3389." Zobrazuje sa na `/sprava-a-ochrana-majetku`.
- Text je odstránený z portfólia na domovskej stránke (`ServicesNebula`,
  `ServicesCarousel`). Pravidlo v `CLAUDE.md` upravené.

**Prečo**

Rozhodnutie Viktora – presné znenie spolupráce s MyLife Slovensko patrí na
stránku Správa a ochrana majetku, nie na domovskú stránku.

**Dotknuté súbory**

`src/lib/seo.ts`, `src/components/ServicesNebula.tsx`,
`src/components/ServicesCarousel.tsx`, `CLAUDE.md`.

**Pozor na**

- `FINANCING_DISCLOSURE` (financovanie vybavenia na `/business-partner`)
  ostáva v pôvodnom znení.

---

## 2026-10-13 – Business partner: diagram „Ako to do seba zapadá"

**Čo sa zmenilo**

- Na `/business-partner` hneď pod hero nová sekcia `#ako-to-zapada`
  (`src/components/PartnerDiagram.tsx`) podľa str. 4 brožúry v5 (Canva
  DAHXUQFH9BU): lekár a jeho rodina v strede, MyMedical ako osobný partner,
  štyri piliere so 4 položkami, spojnice (Štart · Benefit · Sieť, Ordevia
  Connect, Rodina · nástupca, Partneri a licencie) a tri princípy (Jeden
  kontakt, Diagnóza pred odporúčaním, Jasné pravidlá).
- **Každá položka je odkaz** na podstránku alebo sekciu webu (napr. Značka
  a web → Web a SEO, Osobný brand → Osobné značky lekárov, Procesy a rast
  príjmov → Databáza pacientov, Majetok → Správa a ochrana majetku, stred →
  MyMedical).
- Diagram nie je obrázok: desktop = SVG čiary + HTML odkazy, mobil = karty.
  Obe verzie sú v DOM (čitateľné pre vyhľadávače).
- `PillarPage` má nový voliteľný slot `lead` (sekcia pod hero); sekcia
  „Čo konkrétne robíme" má kotvu `#co-robime`.
- Oproti brožúre: „Ordevia CRM" je v diagrame ako „CRM a automatizácie"
  (Ordevia vystupuje len vo vlastnej sekcii, spojnica „Ordevia Connect"
  vedie na jej stránku).

**Prečo**

Stránka Business partner potrebovala na prvý pohľad ukázať, ako do seba
piliere zapadajú – a z diagramu sa dá rovno preklikať na konkrétnu službu.

**Dotknuté súbory**

`src/components/PartnerDiagram.tsx`, `src/components/PillarPage.tsx`,
`src/app/(marketing)/business-partner/Content.tsx`.

**Pozor na**

- Položky piliera 1 a 4 zatiaľ vedú na sekcie stránok pilierov (samostatné
  podstránky neexistujú). Keď vzniknú, stačí zmeniť `href` v `PILLARS`.

---

## 2026-10-13 – Segment „Doplnkové služby v oblasti zdravia"

**Čo sa zmenilo**

- Nová podstránka `/pre-koho/pre-doplnkove-sluzby-v-oblasti-zdravia` –
  zdravotnícke pomôcky, longevity a kozmetické salóny (karty segmentov,
  čo pre nich robíme, blok „Bez prázdnych sľubov", CTA).
- Na `/o-nas#pre-koho` šiesta karta segmentu; mriežka 3 × 2 namiesto 5 v rade.
- Záznam v `ROUTES` → metadata, sitemap, llms.txt, drobčeky a odkaz vo
  footeri (stĺpec Pre koho) vznikajú automaticky.

**Prečo**

Mediconect pracuje aj pre služby, ktoré dopĺňajú zdravotnú starostlivosť –
web ich doteraz nemal medzi cieľovými skupinami.

**Dotknuté súbory**

`src/app/(marketing)/pre-koho/pre-doplnkove-sluzby-v-oblasti-zdravia/*`,
`src/app/(marketing)/o-nas/Content.tsx`, `src/lib/seo.ts`.

**Pozor na**

- Pri zdravotníckych pomôckach a longevity nesľubovať liečebné účinky –
  platia pravidlá reklamy a ochrany spotrebiteľa.

---

## 2026-10-13 – Úvodná stránka podľa architektúry značky + Healthcare marketing

**Čo sa zmenilo**

- **Portfólio služieb** na úvodnej stránke (`ServicesNebula` desktop,
  `ServicesCarousel` mobil) = **štyri piliere** z architektúry značky,
  pomenované a prelinkované ako v menu: Business partner, Healthcare
  marketing, Automatizácie a AI, Správa a ochrana majetku. Nadpis „Štyri
  oblasti. Jeden partner." Pod portfóliom `FINANCE_DISCLOSURE` (pilier 4).
- **Presunuté na `/sluzby` (Healthcare marketing):** „Naša filozofia"
  (`MarketingPhilosophy`), „Čo získate v praxi" (`PracticalBenefits`)
  marketingový proces „Ako prebieha spolupráca" (`MarketingProcess`)
  a „Máte obavy z marketingu?" (`DoctorConcerns`).
  Stránka `/sluzby` je teraz Healthcare marketing (titulok, drobčeky, popis
  v `ROUTES`), CRM a AI sú na nej v bloku „Súvisí: Automatizácie a AI".
  V menu Healthcare marketing pribudla položka „Prehľad".
- **Úvodná stránka – „Ako spolupracujeme"**: štyri kroky z architektúry
  značky (Úvodný rozhovor → Diagnóza → Implementačný plán → Dlhodobá starostlivosť).
- **Prípadová štúdia** „Strategická reaktivácia pacientskej databázy"
  (`CaseStudyDashboard`) presunutá z úvodnej stránky na
  `/sluzby/databaza-pacientov-a-jej-aktivacia#pripadova-studia`.
- **Odstránené z úvodnej stránky:** sekcia Hodnoty 5I (vrátane karty
  Inovácie), štatistiky „Prečo Mediconect" a „Odlíšenie: Čo pre vás
  nerobíme".
- **Ordevia len v sekcii Ordevia:** zmizla zo zoznamu na `/sluzby`, zo
  stĺpca Služby vo footeri, z Cesty lekára (krok Stabilná prevádzka →
  Automatizácie a AI) a z prepojení na `/business-partner`.
- **Ilustračný lekár** „MUDr. Ján Kováč" (`public/Doktor 1.png`) odstránený
  aj so súborom (so súhlasom). Latinský claim, ktorý ho dočasne nahradil,
  sa nepoužil – latinské claimy patria podľa architektúry značky len
  MyMedicalu.

**Prečo**

Architektúra značky v2 (27. 9. 2026): Mediconect je Medical Business
Partner, marketing je jeden zo štyroch pilierov, nie identita značky. Úvodná
stránka preto predstavuje piliere, marketingové texty patria na stránku
Healthcare marketing. Ordevia vystupuje ako produkt s vlastnou sekciou.

**Dotknuté súbory**

`src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/sluzby/Content.tsx`,
`src/app/(marketing)/sluzby/databaza-pacientov-a-jej-aktivacia/Content.tsx`,
`src/components/ServicesNebula.tsx`, `src/components/ServicesCarousel.tsx`,
`src/components/MarketingPhilosophy.tsx`, `src/components/MarketingProcess.tsx`,
`src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`,
`src/components/CestaLekara.tsx`, `src/app/(marketing)/business-partner/Content.tsx`,
`src/lib/seo.ts`.

**Pozor na**

- `ValuesStackingCards.tsx` a `WhatWeDoNot.tsx` sú zmazané (so súhlasom) –
  nikde inde sa nepoužívali. Hodnoty 5I ostávajú na `/o-nas`.
- Detail piliera na desktope sa mení pri prejdení myšou; texty všetkých
  pilierov sú v HTML vďaka mobilnej verzii (`ServicesCarousel`), ktorá je
  v DOM vždy.

---


## 2026-10-13 – Článok EURIPA Rural Health Forum 2026 (Cartagena) + úprava článku z Madridu

**Čo sa zmenilo**

- Nový článok `/blog/euripa-rural-health-forum-2026-cartagena` v kategórii
  `spolupraca`: 15. EURIPA Rural Health Forum (1. – 3. 10. 2026, Cartagena),
  poster *The importance of personalized healthcare marketing for prevention
  within the patient panel* (Čajka J., Struhár V., Molčan Ľ.) – digitálny
  priestor ako „prvá vyšetrovňa", údaje o správaní pacientov online
  (72 / 90 / 52 / 41 / 84 %, zdroj: vlastné údaje Mediconect), e-mail ako
  osobný kanál, prípadová štúdia +42 %, vidiecky kontext. 4 fotky, poster so
  zoomom, FAQ, odkaz na článok z Madridu.
- Článok z Madridu presne podľa posteru *A 21st Century Approach…*: odstránená
  prípadová štúdia (na madridskom posteri nebola, patrí k Cartagene – nahradil
  ju odkaz), citát zo štvrtého piliera doslovne, doplnený vernostný program,
  pod fotkou s roll-upom menovaný MUDr. J. Čajka.
- Zmazané 4 nepoužívané fotky z Madridu v nízkom rozlíšení (so súhlasom).

**Prečo**

V Madride bol jeden poster (koncept preventívneho ekosystému), poster
o personalizovanom marketingu s prípadovou štúdiou bol v Cartagene. Každý
článok teraz zodpovedá svojmu posteru. Druhé medzinárodné vystúpenie v roku
2026 posilňuje sekciu `/o-nas#spolupraca`.

**Dotknuté súbory**

`content/blog/euripa-rural-health-forum-2026-cartagena.mdx`,
`content/blog/europrev-forum-2026-madrid.mdx`, `public/images/blog/euripa-2026/*`,
`public/images/blog/europrev-2026/*`.

**Pozor na**

- `<MetricGrid items={[…]}>` v MDX zlyhá pri builde (JS výrazy v atribútoch
  sa nevyhodnocujú) – metriky dať do hlavičky `metrics:` alebo ako zoznam.
- Na skupinovej fotke z Cartageny je menovaný len MUDr. Ľ. Molčan (spoluautor).

---

## 2026-10-13 – Stránky „Business partner" a „Správa a ochrana majetku"

**Čo sa zmenilo**

- **`/business-partner`** – pilier 01 Založenie a rast (brožúra v5, str. 6):
  komu pomáhame, postup v 4 krokoch (výstup + kto sa zapojí), 6 služieb
  (lokalita a biznis plán, povolenia, vybavenie, financovanie, generačná
  výmena, program Štart), modelová situácia, prepojenie na ďalšie piliere.
- **`/sprava-a-ochrana-majetku`** – pilier 04 Majetok a štruktúra (str. 9–10):
  to isté rozloženie, 8 služieb, navyše ilustračná schéma štruktúry majetku
  (lekár a rodina → holding → ambulancia / investície / nehnuteľnosť / renta)
  a princípy Ochrana – Rast – Kontinuita.
- Obe stránky majú **povinnú informáciu o finančnom sprostredkovaní (NBS)**:
  konštanty `FINANCE_DISCLOSURE` a `FINANCING_DISCLOSURE` v `src/lib/seo.ts`.
- Spoločná šablóna `src/components/PillarPage.tsx` – texty sú v `Content.tsx`
  danej stránky.
- Menu: „Business partner" a „Správa a ochrana majetku" vedú na nové stránky
  (predtým `/#cesta-lekara`). Footer: obe stránky prvé v stĺpci Služby.
- „Cesta lekára" na domovskej stránke: kroky Atestácia, Založenie ambulancie,
  Odovzdanie praxe → `/business-partner`; Budovanie majetku, Dôchodok a renta
  → `/sprava-a-ochrana-majetku` (predtým otvárali kontaktný formulár).
- Záznamy v `ROUTES` → metadata, canonical, sitemap, llms.txt, drobčeky
  a `Service` schema vznikajú automaticky.

**Prečo**

Dve hlavné položky menu viedli len na sekciu domovskej stránky. Majiteľ
ambulancie ani lekár, ktorý rieši majetok, nemal kde zistiť, čo konkrétne
dostane, v akých krokoch a s kým. Texty sú prevzaté z brožúry v5, aby web
a obchodný materiál hovorili rovnako.

**Dotknuté súbory**

`src/app/(marketing)/business-partner/*`, `src/app/(marketing)/sprava-a-ochrana-majetku/*`,
`src/components/PillarPage.tsx`, `src/components/SiteHeader.tsx`,
`src/components/SiteFooter.tsx`, `src/components/CestaLekara.tsx`, `src/lib/seo.ts`.

**Pozor na**

- Informácia o NBS sa nesmie zo stránok o financiách, investíciách, poistení
  a rente odstrániť. Pri zmene registrácie upraviť len konštanty v `seo.ts`.
- Odkaz na online audit (`mediconect.sk/audit` z brožúry) zatiaľ nie je –
  stránka auditu na webe neexistuje.

---

## 2026-10-13 – Prvý článok v sekcii „Medzinárodná a odborná spolupráca": EUROPREV Forum 2026

**Čo sa zmenilo**

- Nový článok `/blog/europrev-forum-2026-madrid` – „EUROPREV Forum 2026
  v Madride: ako vyzerá prevencia v ambulancii 21. storočia". Vychádza
  z príspevku na LinkedIne (15. 6. 2026), z textu Viktora Struhára pred
  konferenciou a zo skutočného posteru *A 21st Century Approach to
  Comprehensive Preventive Care* (preventívny ekosystém: jadro – ambulancia
  VLD 2 + 2, regeneratívna klinika, bistro s indikovanou výživou, zdravotnícky
  marketing). Prípadová štúdia o +42 % je uvedená ako overenie v praxi, nie
  ako obsah posteru. 5 fotiek vo vysokom rozlíšení, FAQ.
- Nový autor `viktor-struhar` (PhDr. Víťazoslav Struhár, Director) v
  `content/authors.ts`.
- Nový formát článku `podujatie` – „Z podujatia".
- Nové MDX bloky `<Figure>` (s voľbou `zoom` – klik otvorí obrázok v plnom
  rozlíšení, použité pri posteri) a `<FigureRow>`. Postup v
  [BLOG.md](BLOG.md#ako-pridať-článok).
- Pole `cover` v hlavičke článku sa reálne používa: obrázok na karte v sekcii
  `/o-nas#spolupraca`, OG obrázok pri zdieľaní a obrázok v `BlogPosting`
  schéme. Bez `cover` ostáva všeobecný `og-image.png`.
- Karty v sekcii spolupráce sú vycentrované, aby 1–2 články neostali zarovnané vľavo.

**Prečo**

Sekcia spolupráce sa bez článku nezobrazuje. Účasť na európskom fóre, kam
Mediconect delegovala SSVPL, je najsilnejší dôkaz odbornej autority – článok
s fotkami z miesta ho robí viditeľným pre klientov, Google aj AI vyhľadávače.
Prvá verzia článku opisovala poster podľa LinkedInu nepresne; po dodaní
originálu je obsah prepísaný podľa skutočného posteru.

**Dotknuté súbory**

`content/blog/europrev-forum-2026-madrid.mdx`, `public/images/blog/europrev-2026/*`,
`content/authors.ts`, `src/lib/blog.ts`, `src/components/blog/MdxComponents.tsx`,
`src/app/(marketing)/blog/[slug]/page.tsx`, `src/app/(marketing)/o-nas/*`, `BLOG.md`.

**Čo treba doplniť ručne**

- Odkaz na LinkedIn profil autora (`sameAs` v `content/authors.ts`) – zatiaľ
  prázdny, presná adresa profilu nebola overená.

**Pozor na**

- Osoby na fotkách s roll-upom a z recepcie nie sú v popisoch menované –
  mená doplniť len so súhlasom.
- V priečinku `europrev-2026` ostali aj prvé verzie fotiek v nízkom rozlíšení
  (`fakulta-mediciny-uam.webp`, `sala-forum.webp`, `poster-mediconect.webp`,
  `roll-up-europrev.webp`) – článok ich nepoužíva, bez súhlasu sa nemažú.

---

## 2026-10-13 – „Pre koho" zlúčené s O nás + sekcia „Medzinárodná a odborná spolupráca"

**Čo sa zmenilo**

- **„Pre koho" je súčasťou stránky O nás** – sekcia „Pre koho pracujeme"
  (`/o-nas#pre-koho`) s piatimi segmentmi a odkazmi na podstránky
  `/pre-koho/*`, ktoré ostávajú.
- `/pre-koho` **trvalo presmeruje (308)** na `/o-nas#pre-koho`
  (`next.config.mjs`), je mimo `sitemap.xml` a `llms.txt`. Drobčeky
  podstránok: Domov › O nás › Pre koho › …
- **Menu bez „Pre koho":** O nás | Business partner | Healthcare marketing ▾ |
  Automatizácie a AI ▾ | Správa a ochrana majetku | MyMedical | Ordevia |
  Blog | [Konzultácia]. S 9 položkami sa desktopové menu zobrazuje už od
  **1360 px** (predtým 1440 px).
- **Footer:** stĺpec „Pre koho" odkazuje na `/o-nas#pre-koho`.
- **Nová kategória blogu `spolupraca` – „Medzinárodná a odborná
  spolupráca"** (konferencie, odborné podujatia doma aj v zahraničí).
  Posledných 6 článkov z nej sa zobrazuje na O nás v sekcii
  `/o-nas#spolupraca`. Kým nie je žiadny článok, sekcia sa nezobrazuje.

**Prečo**

- Rozhodnutie Viktora Struhára: „Pre koho" a „O nás" hovoria o tom istom
  (kto sme a pre koho pracujeme); spolupráca a účasť na odborných
  podujatiach buduje dôveryhodnosť a patrí k predstaveniu firmy.

**Dotknuté súbory**

- `src/app/(marketing)/o-nas/Content.tsx`, `src/app/(marketing)/o-nas/page.tsx`
- `src/lib/blog.ts` (kategória `spolupraca`), `BLOG.md`
- `src/lib/seo.ts` (`/pre-koho` – `parent: "/o-nas"`, `noSitemap`)
- `next.config.mjs` (presmerovanie), `src/app/llms.txt/route.ts`
- `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`

**Čo treba doplniť ručne**

- Prvý článok o konferencii / odbornom podujatí – podklady: názov podujatia,
  dátum, miesto, kto sa zúčastnil, téma vystúpenia alebo prínos, fotky.

**Pozor na**

- Súbor `src/app/(marketing)/pre-koho/page.tsx` ostal, ale vďaka
  presmerovaniu sa nezobrazí. Pri ďalšej úprave ho možno odstrániť.

---

## 2026-10-13 – O nás: odstránené čísla „10+ klientov / 10+ špecializácií"

**Čo sa zmenilo:** z bloku príbehu na `/o-nas` odstránený pás s číslami
„10+ klientov z medicíny" a „10+ špecializácií".

**Prečo:** rozhodnutie Viktora Struhára – čísla zatiaľ nebudú na webe.

**Dotknuté súbory:** `src/app/(marketing)/o-nas/Content.tsx`

**Pozor na:** na domovskej stránke (pás „Prečo my") je „10+ klientov
z medicíny" stále.

---

## 2026-10-13 – Nové hlavné menu: Business partner, Healthcare marketing, Automatizácie a AI, Správa a ochrana majetku

**Čo sa zmenilo**

- Hlavné menu (desktop): **O nás | Pre koho | Business partner |
  Healthcare marketing ▾ | Automatizácie a AI ▾ | Správa a ochrana
  majetku | MyMedical | Ordevia | Blog | [Konzultácia]**. Všetko sú hlavné
  sekcie na rovnakej úrovni.
- **Healthcare marketing ▾:** Akvizícia pacientov, Web a SEO, Sociálne
  siete, Výkonnostný marketing, Email marketing, Databáza pacientov + na
  konci tlačidlo **Dopyt** (formulár `/#dopyt`).
- **Automatizácie a AI ▾:** CRM a automatizácie, Umelá inteligencia.
- **Business partner** (sekcia pre majiteľov kliník a ambulancií)
  a **Správa a ochrana majetku** – kým nemajú vlastné stránky, vedú na
  Cestu lekára na domovskej stránke (`/#cesta-lekara`).
- Z menu odstránené: rozbaľovacie „Služby" (vrátane „Všetky služby"),
  **Výsledky** a samostatné tlačidlo **Dopyt**. Stránky `/sluzby`
  a `/vysledky` ostávajú (odkazy vo footeri).
- Mobilné menu má rovnaké poradie; hlavné sekcie s podpoložkami
  (Healthcare marketing, Automatizácie a AI) majú rovnaký štýl ako ostatné
  hlavné položky, podpoložky sú odsadené – aby nevyzerali ako podsekcia
  predchádzajúcej položky.
- Desktopové menu sa zobrazuje od šírky **1440 px** (predtým 1024 px) – pri
  10 položkách sa na menšiu šírku nezmestí; pod 1440 px je hamburger menu.
  Hlavička je širšia (max. 1440 px) ako obsah stránky a do 1535 px má menšie
  písmo (13 px).
- Kód: jednotný komponent `NavDropdown` a dátové konštanty `leadLinks`,
  `marketingGroup`, `automationGroup` – položky sa menia na jednom mieste.

**Prečo**

- Rozhodnutie Viktora Struhára: menu má odrážať tri oblasti Mediconectu
  (business partner pre majiteľov, marketing, automatizácie a AI), nie
  zoznam marketingových služieb.

**Dotknuté súbory**

- `src/components/SiteHeader.tsx`
- `SEO.md` (zmienka o menu)

**Čo treba doplniť ručne**

- Stránky **Business partner** (majitelia kliník a ambulancií)
  a **Správa a ochrana majetku** – obsah z brožúry v5 (piliere Založenie
  a rast, Majetok a štruktúra).

**Pozor na**

- „Akvizícia pacientov" aj „Výkonnostný marketing" vedú zatiaľ na tú istú
  stránku `/sluzby/akvizicia-a-vykonnostny-marketing`.

---

## 2026-10-13 – O nás podľa brožúry pre lekára v5 + pätička

**Čo sa zmenilo**

- **Hero `/o-nas`:** „Sme strategickým partnerom vašej ambulancie" →
  **„Priestor na medicínu."** s podnadpisom „Váš partner od prvého pacienta
  po posledný deň v praxi." (titulná strana brožúry).
- **Nová sekcia „Naša filozofia – Posol medzi dvoma svetmi"** (text
  z brožúry, vysvetľuje symbol vtáka v logu).
- **Hodnoty 5I** (Integrita, Inteligencia, Individualizácia, Interaktivita,
  Inovácie) s textami z brožúry namiesto štyroch starých hodnôt.
- **„Prečo Mediconect?"** (5 agentúrnych bodov) → „Vy ovládate medicínu.
  O všetko ostatné sa postaráme my." s tromi princípmi z brožúry: Jeden
  kontakt, Diagnóza pred odporúčaním, Transparentné pravidlá.
- **Záverečná výzva:** „Prvý krok je rozhovor." + tlačidlo „Dohodnúť
  úvodný rozhovor".
- **SEO `/o-nas`:** titulok „O nás – marketingová agentúra pre
  zdravotníctvo" → „O nás – Medical Business Partner pre lekárov", nový popis.
- **Pätička (celý web):** „Inteligentný marketing pre ambulancie a kliniky
  21. storočia…" → „Medical Business Partner – partner lekára od prvého
  pacienta po posledný deň v praxi."

**Prečo**

- Stránka aj pätička stále predstavovali Mediconect ako marketingovú
  agentúru. Brožúra v5 má schválené texty novej koncepcie; reštrukturalizácia
  v2 presúva hodnoty 5I na O nás. Požiadavka Viktora Struhára.

**Dotknuté súbory**

- `src/app/(marketing)/o-nas/Content.tsx`
- `src/lib/seo.ts` (záznam `/o-nas`)
- `src/components/SiteFooter.tsx`

**Čo treba doplniť ručne**

- Sekcia **Tím** s menami a fotkami a sekcia **Partneri** (UNIVERSAL
  maklérsky dom, Ordevia, daňoví poradcovia) – chýbajú podklady.
- Hodnoty 5I sú zatiaľ aj na domovskej stránke (`ValuesStackingCards`);
  podľa reštrukturalizácie v2 ich odtiaľ odstrániť.

**Pozor na**

- Princíp „Transparentné pravidlá" uvádza NBS a SKDP – pri zmene partnerov
  ho treba aktualizovať spolu s právnym textom.

---

## 2026-10-13 – O nás: text „Vašu odbornosť meníme na dôveru" z brožúry

**Čo sa zmenilo:** na `/o-nas` je v bloku príbehu namiesto všeobecného
textu („V roku 2026 už nestačí len byť na internete…", „Mediconect spája
svet marketingu a medicíny…") text zo strany „O nás" brožúry pre lekára v5:
nadpis „Vašu odbornosť meníme na dôveru.", citát „Málokto sa pritom pýta,
kto sa stará o vaše zázemie." a dva odseky o vzniku a platforme. Upravený
aj alt text obrázka.

**Prečo:** text na webe nikdy nebol (v kóde bola len prvá veta v pätičke).
Starý text predstavoval Mediconect ako marketingovú agentúru; text
z brožúry zodpovedá koncepcii Medical Business Partner a je schválený
v brožúre. Požiadavka Viktora Struhára.

**Dotknuté súbory:** `src/app/(marketing)/o-nas/Content.tsx`

**Čo treba doplniť ručne:** Hero stránky `/o-nas` („Sme strategickým
partnerom vašej ambulancie") a hodnoty (4 karty namiesto 5I z brožúry)
ešte zodpovedajú starej koncepcii – na ďalšiu úpravu.

---

## 2026-10-13 – Domovská stránka: sekcia „Cesta lekára" namiesto „Pre koho pracujeme"

**Čo sa zmenilo**

- Pod Hero je nová sekcia **„Cesta lekára – V ktorej fáze ste vy?"**
  (`CestaLekara`) podľa reštrukturalizácie webu v2, bod 2.
- Prepínač dvoch vetiev:
  - **Som majiteľ / zakladám prax:** Atestácia → Založenie ambulancie →
    Prví pacienti → Stabilná prevádzka → Budovanie majetku → Odovzdanie praxe.
  - **Som zamestnaný lekár:** Rezidentúra → Špecialista → Vedúci lekár /
    primár → Budovanie majetku → Dôchodok a renta.
- Spojnica **„Prechod do vlastnej praxe"** prepne na vetvu majiteľa
  a zvýrazní krok Založenie ambulancie.
- Každý krok má krátky text a odkaz: Prví pacienti → akvizícia a marketing,
  Stabilná prevádzka → Ordevia Connect, kroky zamestnaného lekára →
  MyMedical, ostatné (kým neexistujú stránky pilierov) → kontaktný formulár.
- Pás „Pre koho pracujeme" (5 typov zariadení) z domovskej stránky
  odstránený. Komponent `ForWhomStrip` a stránky `/pre-koho/*` ostávajú.

**Prečo**

- Lekár sa na webe hľadá podľa svojej situácie, nie podľa typu zariadenia.
  Sekcia ukazuje, že Mediconect je partner v každej fáze kariéry – vrátane
  zamestnaných lekárov, ktorých web doteraz neoslovoval.

**Dotknuté súbory**

- `src/components/CestaLekara.tsx` (nový)
- `src/app/(marketing)/HomeContent.tsx`

**Čo treba doplniť ručne**

- Krátke texty krokov napísal Claude v duchu koncepcie – na schválenie
  Viktorom Struhárom.
- Keď vzniknú stránky pilierov a programu Štart (Fáza 2–3), prepojiť na ne
  kroky, ktoré dnes otvárajú kontaktný formulár (v `CestaLekara.tsx` zmeniť
  `action` na `{ href: "..." }`).

**Pozor na**

- Obe vetvy sú v HTML vždy, neaktívna je len skrytá (`hidden`) – kvôli
  vyhľadávačom a AI crawlerom. Nemeniť na podmienené vykresľovanie.
- Texty krokov o majetku sú zámerne bez sľubov výnosov (pravidlá obsahu,
  reštrukturalizácia v2, časť 7).

---

## 2026-10-13 – Hero: stlmené fotky v koláži

**Čo sa zmenilo:** fotky v `HeroCollage` majú priehľadnosť 80 %, mierne nižšiu
sýtosť farieb a tmavú vrstvu (navy, 20 %).

**Prečo:** svetlé fotobankové fotky (biele pozadia) na tmavom webe príliš
„bili do očí" a odťahovali pozornosť od nadpisu. Požiadavka Viktora
Struhára.

**Dotknuté súbory:** `src/components/HeroCollage.tsx`

**Pozor na:** priehľadnosť je na samotnej fotke, nie na karte – tieň
a orámovanie kariet ostávajú výrazné. Mieru stlmenia meniť cez triedy
`opacity-80`, `saturate-[0.85]` a `bg-navy-dark/20`.

---

## 2026-10-13 – Hero: koláž lekár – pracovný stôl – lekárka (namiesto AI záberov)

**Čo sa zmenilo**

- Komponent `HeroDayStrips` (tri pruhy s AI fotkami) nahradil nový
  **`HeroCollage`**: v strede štvorcová fotka pracovného stola lekárov
  (pevná, dominantná), po stranách na výšku lekár (vľavo hore) a lekárka
  (vpravo dole), ktoré čiastočne prekrývajú stred.
- Bočné fotky sú **dynamické**: jemne sa vznášajú a pri pohybe myši (na
  mobile pri scrollovaní) sa posúvajú proti sebe. Pri
  `prefers-reduced-motion` sú statické.
- Fotky dodal Viktor Struhár (bezplatná fotobanka); orezané (bez bielych
  okrajov) a uložené ako WebP.

**Prečo**

- AI-generované fotky aj video pôsobili umelo – rozhodnutie Viktora
  Struhára nepoužívať ich. Koláž s reálnymi ľuďmi a pracovným stolom nesie
  odkaz „vy medicína, my všetko okolo".

**Dotknuté súbory**

- `src/components/HeroCollage.tsx` (nový, premenovaný z `HeroDayStrips.tsx`)
- `src/app/(marketing)/HomeContent.tsx`
- `public/images/hero/hero-{lekar,lekarka,pracovny-stol}.webp` (nové)

**Čo treba doplniť ručne**

- Licencia: fotky sú z bezplatnej fotobanky, potvrdil Viktor Struhár
  13. 10. 2026.
- Neskôr nahradiť vlastnými fotkami – stačí prepísať tri `.webp` súbory
  (pri výmene na produkcii použiť **nové názvy súborov**, inak môže
  optimalizátor obrázkov / CDN ukazovať starú verziu).

---

## 2026-10-13 – Funkcia pod fotkou: „Director"

**Čo sa zmenilo:** v kontaktnom okne a na `/dakujeme` je pod menom
PhDr. Víťazoslava Struhára funkcia „Director" namiesto „Marketing Director".

**Prečo:** titul „Marketing Director" zužoval Mediconect na marketingovú
agentúru, čo nesedí s koncepciou Medical Business Partner. Rozhodnutie
Viktora Struhára.

**Dotknuté súbory:** `src/components/ContactModal.tsx`,
`src/app/dakujeme/Content.tsx`

---

## 2026-10-13 – Kontaktný formulár: portrét a text podľa novej koncepcie

**Čo sa zmenilo**

- **Kontaktné okno (`ContactModal`)** – malé kruhové foto nahradené veľkým
  portrétom (3 : 4, meno a funkcia priamo na fotke). Na mobile je portrét
  užší, aby formulár nebol príliš nízko.
- Nadpis „Získajte 30 minútovú analýzu potenciálu vašej ambulancie" →
  **„Úvodný rozhovor o vás a vašej praxi"**. Podnadpis: „30 minút o tom,
  v akej fáze kariéry ste a čo vás okolo medicíny najviac zaťažuje. Odídete
  s konkrétnym ďalším krokom." Poznámka: „Prvý rozhovor je bezplatný
  a k ničomu vás nezaväzuje."
- Tlačidlo formulára „Chcem bezplatnú konzultáciu" → **„Dohodnúť úvodný
  rozhovor"**.
- Stránka **`/dakujeme`** používa rovnakú novú fotografiu (zostáva kruhová).

**Prečo**

- Pôvodný text predával „analýzu ambulancie" – jazyk marketingovej
  agentúry. Nová koncepcia (Medical Business Partner, partner lekára
  v každej fáze kariéry) stavia na osobnom vzťahu; veľký reálny portrét
  človeka, ktorý sa ozve, buduje dôveru viac ako malá ikonka.

**Dotknuté súbory**

- `src/components/ContactModal.tsx`
- `src/app/dakujeme/Content.tsx`
- `public/images/tim/viktor-struhar.webp` (nový, 900 × 1200)

**Pozor na**

- Starý `public/reditel.png` sa už nikde nepoužíva; zostal v repozitári,
  nemazal sa.

---

## 2026-10-13 – Iba doložiteľné čísla: preč súhrnné odhady a protirečenia

**Čo sa zmenilo**

- **`/vysledky`** – štvorica „+140 % dopytov / 98 % spokojnosť / 50k+
  pacientov / ROI x4.2" nahradená číslami z prípadovej štúdie na tej istej
  stránke: +42 % rezervácií na preventívne prehliadky, 1 618 oslovených
  pacientov, 99 % doručených a 71 % otvorených e-mailov. Nad číslami je
  vysvetlivka, že ide o jednu meranú kampaň.
- **E-mail marketing** – karta „ROI v zdravotníctve 42 : 1+" nahradená
  nárastom rezervácií (+42 %); doručiteľnosť a otvorenosť zjednotené
  s prípadovou štúdiou (99 %, 71 %). Odrážky so všeobecnými štatistikami bez
  zdroja („99 % ľudí…", „30 % efektívnejšia…", „7–10 % na FB") prepísané na
  tvrdenia bez nedoložených čísel.
- **Domovská stránka** – z pásu „Prečo my" odstránené „98 % spokojných
  klientov" (zostávajú tri položky). V Hero odstránený riadok s vymyslenými
  iniciálami (MU, PK, DL, SK) a starým textom „navýšime príjmy vašej
  klinickej praxe".
- **`/o-nas`** – „100+ spokojných lekárov" zmenené na „10+ klientov
  z medicíny", aby sa zhodovalo s domovskou stránkou.

**Prečo**

- Web uvádzal protichodné čísla (ROI +247 % vs. x4.2, 10+ vs. 100+
  klientov) a čísla, ktoré sa nedali doložiť. Lekár ako cieľová skupina je
  voči nepodloženým tvrdeniam citlivý – jediné protirečenie zhodí
  dôveryhodnosť celého webu.
- Pravidlo odteraz: **číslo o našich výsledkoch smie byť na webe len vtedy,
  ak za ním stojí meranie** (dnes jediný zdroj: prípadová štúdia
  v `CaseStudyDashboard`). Pri stránkach `/vysledky` a e-mail marketingu je
  to poznačené aj komentárom v kóde.

**Dotknuté súbory**

- `src/app/(marketing)/vysledky/Content.tsx`
- `src/app/(marketing)/sluzby/email-marketing-a-praca-s-datami/Content.tsx`
- `src/app/(marketing)/HomeContent.tsx`
- `src/app/(marketing)/o-nas/Content.tsx`

**Čo treba doplniť ručne**

- Overiť skutočný počet klientov – web teraz konzervatívne uvádza „10+".
- Ďalšie prípadové štúdie s meraním = jediný spôsob, ako pridať nové čísla.

**Pozor na**

- Všeobecné trhové štatistiky bez zdroja zostávajú na stránkach Web a SEO
  („71 % pacientov…", „80 % dospelých…"), Sociálne siete („71 %…") a AI
  („80 % bežných otázok"). Pri ďalšej úprave doplniť zdroj alebo prepísať.

---

## 2026-10-13 – Hero: Medical Business Partner, bez nedoložiteľných metrík

**Čo sa zmenilo**

- Hero domovskej stránky má schválené texty novej koncepcie:
  nadtitul **„Medical Business Partner"**, nadpis **„Partner lekára v každej
  fáze kariéry."**, podnadpis **„Vy sa venujete medicíne. My všetkému, čo ju
  obklopuje."**
- Odstránený pravý blok plávajúcich kariet s metrikami (ROI +247 %,
  spokojnosť 98,2 %, +127 nových pacientov / mes.).
- Namiesto nich nový komponent `HeroDayStrips` – „Jeden deň lekára, tri fázy":
  fotka rozdelená na tri zvislé pruhy (ráno / deň / večer), ktoré sa pri
  pohybe myši (na mobile pri scrollovaní) posúvajú rôznou rýchlosťou a smerom.
  Na rozdiel od starých kariet sa zobrazuje aj na mobile (pod textom).
- Rozloženie Hero zmenené z 8 + 4 stĺpcov na 7 + 5.

**Prečo**

- Čísla v Hero sa nedali doložiť a protirečili číslam na iných stránkach
  (napr. `/vysledky` uvádza ROI x4,2) – riziko pre dôveryhodnosť, ktoré je
  v zdravotníctve vážnejšie ako chýbajúci efekt.
- Nová koncepcia značky: Mediconect ako partner lekára naprieč kariérou, nie
  len agentúra na akvizíciu pacientov. Tri fázy dňa sú vizuálna metafora fáz
  kariéry.

**Dotknuté súbory**

- `src/app/(marketing)/HomeContent.tsx`
- `src/components/HeroDayStrips.tsx` (nový)
- `public/images/hero/den-lekara-{rano,den,vecer}.webp` (nové)

**Čo treba doplniť ručne**

- Fotky sú dočasne **AI-generované** (Higgsfield). Pre finálnu verziu
  odporúčame reálne fotenie lekára podľa rovnakého scenára (ráno – príchod,
  deň – konzultácia s pacientom, večer – administratíva). Výmena = nahradiť
  tri `.webp` súbory v `public/images/hero/` (formát na výšku, cca 3 : 5).

**Pozor na**

- Pohyb pruhov rešpektuje `prefers-reduced-motion` – vtedy sú statické.
- Ostatné nedoložené čísla na webe (`/vysledky`, stránka e-mail marketingu
  „42 : 1") zatiaľ zostávajú – riešia sa v ďalších sekciách.

---

## 2026-10-13 – MyMedical v menu a prieskum AI na stránke umelej inteligencie

**Čo sa zmenilo**

- **MyMedical – komunita lekárov** je v hlavnom menu (desktop za „Blog",
  v mobilnom menu s podnadpisom „komunita lekárov") a v spodnom riadku
  footera. Klik vedie priamo na `https://www.mymedical.sk` – web zostáva na
  svojej doméne, mediconect.sk naň len presmeruje.
- **Domovská stránka:** pod sekciou „Pre koho pracujeme" je nenápadný pás
  `MyMedicalStrip` – „MyMedical – komunita lekárov" s odkazom „Vstúpiť"
  a menším odkazom „Prieskum o administratíve". Bez framer-motion, aby bol
  viditeľný vždy.
- Nová krátka adresa **`mediconect.sk/mymedical`** → presmerovanie 307 na
  `mymedical.sk` (`redirects()` v `next.config.mjs`). Hodí sa do e-mailov,
  prezentácií a na vizitky.
- Na stránke **Umelá inteligencia pre ambulanciu** pribudla pred záverečnou
  výzvou sekcia **„Čo vám v ambulancii berie najviac času?"** (kotva
  `#prieskum`) – pozvánka na prieskum administratívnej záťaže lekárov
  s tlačidlom „Vyplniť prieskum", ktoré vedie na `mymedical.sk/dotazniky/AI`.
  Text je prevzatý z úvodu samotného prieskumu.
- Nová konštanta `MYMEDICAL` v `src/lib/seo.ts` (názov, adresa webu, krátka
  adresa, adresa prieskumu).
- `llms.txt` má sekciu MyMedical s odkazom na komunitu aj prieskum.
- Desktopové menu: medzi `lg` a `xl` (1024–1279 px) sú menšie rozostupy
  a texty sa nezalamujú, logo sa nezmenšuje. S novou položkou by sa inak
  „Pre koho" a „O nás" zalomili na dva riadky a logo by sa stlačilo.

**Prečo**

MyMedical je komunita lekárov od Mediconectu, ale z mediconect.sk na ňu
neviedol žiadny odkaz. Prieskum o administratívnej záťaži zbiera dáta pre
vývoj AI asistenta – stránka o AI pre ambulancie je presne miesto, kde ho
čítajú lekári, ktorých sa týka. Formulár zostáva na mymedical.sk, kde má
backend aj súhlasy GDPR; na mediconect.sk sa nekopíruje ani nevkladá cez
iframe (obsah by nevideli crawlery a výška iframe sa naprieč doménami
nedá spoľahlivo prispôsobiť).

**Dotknuté súbory**

- `src/lib/seo.ts` – konštanta `MYMEDICAL`
- `next.config.mjs` – presmerovanie `/mymedical`
- `src/components/SiteHeader.tsx` – položka v menu, rozostupy pri `lg`
- `src/components/SiteFooter.tsx`
- `src/components/MyMedicalStrip.tsx` – nový, `src/app/(marketing)/HomeContent.tsx`
- `src/app/(marketing)/sluzby/umela-inteligencia-pre-ambulanciu/Content.tsx`
- `src/app/llms.txt/route.ts`
- `SEO.md` – nová časť „MyMedical – komunita lekárov"

**Pozor na**

- Adresa `mymedical.sk` je v `MYMEDICAL` **aj** v `next.config.mjs` –
  konfigurácia Next.js TypeScript konštanty neimportuje. Pri zmene upraviť obe.
- Desktopové menu je pri 1024 px už takmer plné (rezerva ~40 px). Ďalšia
  položka sa tam bez zmeny rozloženia nezmestí.

---

## 2026-10-11 – Ukážka aplikácie pre pacientov a QR kódy na ukážky Ordevie

**Čo sa zmenilo**

- Na stránke Ordevie (`/sluzby/webova-aplikacia-ordevia`, kotva `#ukazka`)
  sú pod sebou **dva boxy, každý s QR kódom**:
  - **CRM – „Vyskúšajte si Ordeviu na vlastnej koži"**: text a tlačidlo
    „Vyžiadať prístup" (formulár `demoUrl`) zostali ako predtým, pribudol
    QR kód na koreň `https://demo.ordevia.sk` (ako v prezentácii).
  - **Nový box „Pozrite sa na Ordeviu očami pacienta"**: tlačidlo aj QR kód
    na `https://connect-demo.ordevia.sk` (otvorená ukážka bez prihlásenia).
  
  QR kód je len na počítači (od `md`). Na mobile je skrytý – telefónom sa
  nedá naskenovať sám seba, stačí tlačidlo.
- Nový komponent `OrdeviaQr` – server component, ktorý pri builde vygeneruje
  QR kód ako SVG (knižnica `qrcode`). Do klientskej stránky ide ako prop
  z `page.tsx`, do prehliadača nejde žiadny JavaScript navyše.
- V `ORDEVIA` (`src/lib/seo.ts`) pribudli `connectDemoUrl` a `crmDemoUrl`
  (zatiaľ len pre QR kód CRM). Všetky tlačidlá „Vyžiadať prístup" vedú ďalej
  na formulár `demoUrl`.
- Domovská stránka (sekcia Ordevia): pod tlačidlami odkaz „ukážka aplikácie"
  na `connect-demo`.
- FAQ „Dá sa Ordevia vyskúšať?" a `llms.txt` spomínajú aj ukážku aplikácie
  pre pacientov.

**Prečo**

Obchodný tím (prezentácia „Ordevia CRM + Conect", 10/2026) používa dve
ukážky s QR kódmi – aplikáciu pre pacientov na `connect-demo.ordevia.sk`
(strana 9) a testovacie CRM na `demo.ordevia.sk` (strana 20). Web mal doteraz
len žiadosť o prístup do CRM; aplikáciu pre pacientov si návštevník nemal ako
pozrieť. QR kód rieši bežný prípad – lekár číta web na počítači, ale aplikácia
pre pacientov je stavaná pre mobil. QR kód CRM vedie na koreň podľa
prezentácie, tlačidlo zostáva na formulári (rozhodnutie z 11. 10. 2026).

Z prezentácie sa na web **nepreberá nič iné** – partnerské služby,
čísla z prípadovej štúdie, AI Copilot ani správa webu nie sú medzi overenými
tvrdeniami (`ORDEVIA.md`, časť 5).

**Dotknuté súbory**

- `src/components/OrdeviaQr.tsx` – nový
- `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/page.tsx`, `Content.tsx`, `faq.ts`
- `src/components/OrdeviaShowcase.tsx`
- `src/app/llms.txt/route.ts`
- `src/lib/seo.ts`
- `package.json` – závislosť `qrcode` (+ `@types/qrcode`)
- `ORDEVIA.md` – adresy, overenie `connect-demo`

**Pozor na**

- QR kód sa generuje z adresy v `ORDEVIA` – pri zmene adresy stačí upraviť
  `seo.ts`, nový QR vznikne pri ďalšom builde.
- QR kód je tmavý na bielom podklade úmyselne. Inverzný (svetlý na tmavom)
  niektoré čítačky neprečítajú. Okraj okolo kódu (quiet zone) nezmenšovať.
- `connect-demo` je statická ukážka, neposiela žiadne údaje (overené v sieťovej
  komunikácii 11. 10. 2026) – preto sa zásady ochrany osobných údajov
  nemenili. Ak by ukážka začala zbierať údaje (napr. skúšobné objednanie
  s e-mailom), treba doplniť bod 3.5 zásad.

---

## 2026-10-08 – Popis vo výsledkoch Google: „Strategický partner pre lekárov a kliniky"

**Čo sa zmenilo**

- Meta popis domovskej stránky (`description`, Open Graph aj Twitter karta)
  začína vetou **„Strategický partner pre lekárov a kliniky."**:
  „Strategický partner pre lekárov a kliniky. Budujeme dôveru a autoritu vašej
  praxe – od brandu a vizuálnej identity až po akvizíciu pacientov."
  (predtým „Strategický partner pre lekárov a ambulancie, ktoré hľadajú…" –
  záznam z 2026-09-28).
- Text pod H1 na domovskej stránke: „Strategický partner pre lekárov a kliniky.
  Komplexné riešenia v oblasti brandu, vizuálnej identity aj akvizície
  pacientov." (predtým „…pre lekárov a ambulancie, ktoré hľadajú komplexné
  riešenia…").

**Prečo**

Google pod titulkom nezobrazoval náš meta popis, ale vetu z úvodného textu
stránky („Strategický partner pre lekárov a ambulancie, ktoré hľadajú…").
To bolo zámerné (záznam z 2026-09-28), ale požadované znenie je teraz
„Strategický partner pre lekárov a kliniky". Preto je
rovnaká veta na začiatku meta popisu **aj** v texte stránky – nech si Google
vyberie ktorýkoľvek zdroj, popis začne správne. Rozdelenie na dve vety zároveň
odstraňuje gramatickú nezhodu „lekárov … , ktoré hľadajú".

**Dotknuté súbory**

- `src/lib/seo.ts` – `ROUTES["/"].description` (odtiaľ ho preberá OG a Twitter
  v `layout.tsx`)
- `src/app/(marketing)/HomeContent.tsx` – text pod H1

**Pozor na**

- Popis vo výsledkoch si vyberá Google sám a môže ho prispôsobiť dopytu –
  presné znenie sa zaručiť nedá. Ak sa text pod H1 a meta popis rozídu, Google
  často zoberie text zo stránky.
- Zmena sa prejaví až po opätovnom prehľadaní (Search Console → Kontrola
  webovej adresy → Požiadať o indexovanie).

---

## 2026-10-02 – Titulok domovskej stránky: „Biznis partner pre lekárov"

**Čo sa zmenilo**

- Titulok domovskej stránky (`<title>`, Open Graph aj Twitter karta) je
  **„Mediconect | Biznis partner pre lekárov"** namiesto
  „Mediconect | Strategický partner pre zdravotníctvo".
- Alt text OG obrázka: „Mediconect – Biznis partner pre lekárov".

**Prečo**

Zosúladenie s novým podnadpisom loga („medical business partner") – značka sa
vo výsledkoch vyhľadávania prezentuje ako obchodný partner lekárov. Kratší
titulok sa zároveň zmestí do výsledku Google na mobile (predošlý sa orezával
za slovom „pre").

**Dotknuté súbory**

- `src/lib/seo.ts` – `ROUTES["/"].title` (odtiaľ ho preberá aj OG a Twitter
  v `layout.tsx`)
- `src/app/layout.tsx` – alt text OG obrázka

**Pozor na**

Google zobrazí nový titulok až po opätovnom prehľadaní stránky. Urýchliť sa to
dá cez Search Console → Kontrola webovej adresy → Požiadať o indexovanie.

---

## 2026-09-28 – Podtext domovskej stránky: „lekárov a ambulancie"

**Čo sa zmenilo**

- Úvodný odsek v hero sekcii domovskej stránky: „Strategický partner pre
  lekárov **a ambulancie**, ktoré hľadajú…" (predtým „lekárov, kliniky
  a ambulancie").
- Meta description domovskej stránky (`ROUTES["/"]` v `src/lib/seo.ts`) je
  teraz rovnaká veta ako hero odsek (predtým „Budujeme dôveru a autoritu
  vašej praxe…"). Z nej sa berie aj Open Graph popis a popis v `llms.txt`.

**Prečo**

Google vo výsledkoch vyhľadávania nezobrazoval našu meta description, ale
vytiahol si text z hero odseku – s formuláciou „lekárov, kliniky
a ambulancie". Podtext má znieť „Strategický partner pre lekárov
a ambulancie". Upravil sa preto hero odsek a meta description sa s ním
zjednotila, aby Google ponúkal rovnaký text bez ohľadu na to, ktorý zdroj
si vyberie.

**Dotknuté súbory**

- `src/app/(marketing)/HomeContent.tsx`
- `src/lib/seo.ts`

**Čo treba doplniť ručne**

- Po nasadení požiadať o opätovné indexovanie domovskej stránky v Google
  Search Console (Kontrola webovej adresy → Požiadať o indexovanie).
  Inak sa nový podtext vo výsledkoch objaví až pri ďalšom prechode crawlera.

**Pozor na**

- Snippet vo výsledkoch si vyberá Google sám – meta description je len
  návrh. Preto je dôležité, aby rovnakú formuláciu mal aj viditeľný text.
- Popis `WebSite` v structured data (`src/app/layout.tsx`) a popisy
  ostatných stránok stále spomínajú aj kliniky – zámerne sa nemenili.

---

## 2026-09-27 – Logo: podnadpis „medical business partner"

**Čo sa zmenilo**

- V logu `public/Logo final.png` je pod slovom „mediconect" nový podnadpis
  **„medical business partner"** namiesto „healthcare marketing".
- Alt text loga v hlavičke: „Mediconect – logo, medical business partner"
  (predtým „…, healthcare marketing agentúra").

**Prečo**

Značka sa má prezentovať ako obchodný partner pre medicínu, nie len ako
marketingová agentúra. Podnadpis je súčasťou obrázka, preto sa upravil
priamo PNG – vtáčik aj nápis „mediconect" zostali nedotknuté (pixel po pixeli).

**Ako sa to robilo**

1. Zistilo sa, že pôvodný podnadpis je **Stolzl Regular** – vykreslený text
   z `public/fonts/stolzl_regular.otf` sa s originálom prekrýva na pixel
   (Medium je už hrubší).
2. V PNG sa zmazalo všetko od y = 290 px (wordmark končí na y = 282).
3. Nový text sa previedol na krivky (`opentype.js`) a vykreslil cez `sharp`:
   veľkosť 56,89 px, baseline y = 347,1, farba `#87D4DA`, pravý okraj na
   x = 1200 – rovnaké parametre ako pôvodný podnadpis.

**Dotknuté súbory**

- `public/Logo final.png`
- `src/components/SiteHeader.tsx` – alt text
- `brand_guidelines.md` – nová sekcia „Logo"

**Pozor na**

- Rozmer obrázka zostal 1200 × 362 px, takže `width`/`height` v `<Image>`
  sa meniť nemuseli. Nový text je dlhší (začína na x ≈ 451 namiesto 563),
  ale stále sa zmestí pod wordmark.
- Obrázok je v Google a sociálnych sieťach nakešovaný – nové logo sa tam
  prejaví s oneskorením.

---

## 2026-09-25 – Ordevia: vnútorný kruh symbolu v tlačidle v menu

**Čo sa zmenilo**

- Symbol Ordevie v tlačidle „ordevia" v hornej lište má **24 px** namiesto
  18 px (desktop) a 16 px (mobil).
- Tlačidlo má menší vertikálny padding (`py-[5px]` / `py-[3px]`) a o kúsok
  užší horizontálny, aby sa výška nezmenila (desktop ~36 px, mobil ~31 px).

**Prečo**

V tlačidle bol vidieť len vonkajší ťah symbolu, v strede bola tmavá diera.
`OrdeviaSymbol` pod 24 px vnútorný ťah nevykresľuje – je to pravidlo brand
kitu „Sweep Duo" (rovnako ho má aj aplikácia Ordevia, `jeBezVnutornehoTahu`).
Namiesto porušenia pravidla sa symbol zväčšil na hranicu, pri ktorej sa
vnútorný ťah kreslí.

**Dotknuté súbory**

- `src/components/SiteHeader.tsx` – `OrdeviaButton`
- `ORDEVIA.md` – sekcia „Tlačidlo v menu"

**Pozor na**

- Symbol v lište nezmenšovať pod 24 px, inak vnútorný kruh opäť zmizne.
- Desktopové tlačidlo je o ~2 px širšie. Pri 1024 px sa lišta stále zmestí
  do jedného riadku (overené), rezerva je však ešte menšia.

---

## 2026-09-24 – Ordevia: skutočné obrazovky namiesto náhľadu v CSS, tlačidlo v menu

**Čo sa zmenilo**

- **Stránka Ordevie:**
  - v úvode („Najprv termín. Potom aplikácia.") je namiesto vymysleného
    telefónu v CSS obrazovka **Prehľad dňa** („Dobré ráno, Mária"),
  - nová sekcia **„Tri obrazovky, ktoré tím otvára každý deň"** (kotva
    `#pre-tim`) – Prehľad dňa, Rezervácie a Tímový chat, každá zvlášť
    s nadpisom, popisom a štyrmi bodmi,
  - sekcia s troma telefónmi spolu „Celá klinika vo vašom mobile." zostala,
    presunula sa nižšie pred výzvu na ukážku (kotva `#v-mobile`).
- **Homepage:** dve časti Ordevie zlúčené do **jednej sekcie** – vľavo
  posolstvo, 4 body a tlačidlá, vpravo tri telefóny. Vymyslený telefón
  v CSS je preč.
- **Menu:** nové tlačidlo **„ordevia"** (symbol + wordmark) v hornej lište,
  na mobile vedľa hamburgera – Ordevia je vidieť na každej stránke.
  Aby sa lišta pri 1024 px zmestila do jedného riadku, zmizol z nej odkaz
  „Domov" (na úvod vedie logo) a odkazy majú do 1280 px menší rozostup.
- **Odstránený** `src/components/OrdeviaPhoneMockup.tsx` (už nikde nebol použitý).
- `OrdeviaCrmPhones.tsx` vie zobraziť aj jednu obrazovku (`OrdeviaCrmPhone`).

**Prečo**

Náhľad v CSS bol vymyslený, kým teraz máme skutočné obrazovky. Na homepage
boli dve samostatné časti o Ordevii za sebou, čo pôsobilo roztrieštene.
Ordevia je nový produkt a má byť vidieť stále, nielen v rozbaľovacom menu
Služby. Detaily menu a obrázkov sú v [ORDEVIA.md](ORDEVIA.md).

**Dotknuté súbory**

- `src/components/SiteHeader.tsx`, `OrdeviaShowcase.tsx`, `OrdeviaCrmPhones.tsx`
- `src/components/OrdeviaPhoneMockup.tsx` (odstránený)
- `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`
- `ORDEVIA.md` – menu, obrázky, otvorené otázky

**Pozor na**

- Na webe teraz **nie je žiadny obrázok aplikácie pre pacientov**, len CRM.
  Popisky preto hovoria „Ukážka CRM s ilustračnými údajmi". Pri texte
  o pacientovi obrazovky CRM nepoužívať.
- Horná lišta je pri 1024 px takmer plná (~15 px voľného miesta). Ďalší
  odkaz sa do nej nezmestí bez úpravy.

---

## 2026-09-24 – Ordevia: obrazovky CRM na mobile

**Čo sa zmenilo**

- **Nová sekcia „Celá klinika vo vašom mobile."** na stránke
  `/sluzby/webova-aplikacia-ordevia` (kotva `#pre-tim`, hneď za „Pacient aj
  tím vidia to isté"). Vľavo text a tri body (prehľad dňa, rezervácie
  a potvrdenia, tímový chat), vpravo tri telefóny s obrazovkami CRM.
- **Homepage**: pod sekciou Ordevie menší blok s rovnakým nadpisom, troma
  telefónmi a odkazom „Čo uvidí váš tím" na `#pre-tim`.
- **Nový komponent `OrdeviaCrmPhones.tsx`** – tri PNG telefóny cez
  `next/image` (Rezervácie · Prehľad dňa · Tímový chat), poskladané cez
  seba ako na propagačnom banneri.
- **Obrázky** `public/images/ordevia/ordevia-crm-{rezervacie,prehlad,chat}.png`
  – prevzaté z repozitára Ordevia (`propagacia/ordevia-mobil/`).
- **SEO/GEO**: `featureList` v `WebApplication` schema a `llms.txt` doplnené
  o tímový chat a CRM v prehliadači na mobile.

**Prečo**

Stránka Ordevie mala len ilustračný náhľad aplikácie pre pacientov nakreslený
v CSS a kliniky nevideli, s čím bude pracovať ich tím. Prišli skutočné
obrazovky CRM (s vymyslenými údajmi) aj s bannerom. Banner sa nevložil ako
obrázok, ale jeho rozloženie je poskladané v HTML: text v obrázku nevidia
vyhľadávače ani AI crawlery a na mobile by bol nečitateľný. Obrázky zostali
PNG, nie SVG – ide o vykreslené obrazovky, SVG by bolo ťažšie a menej ostré.

Všetky tri obrazovky aj texty sekcie sú overené v kóde Ordevie (tímový chat,
prehľad dňa, potvrdenie rezervácie, mobilné menu CRM) a zapísané do tabuľky
v [ORDEVIA.md](ORDEVIA.md).

**Dotknuté súbory**

- `src/components/OrdeviaCrmPhones.tsx` (nový), `src/components/OrdeviaShowcase.tsx`
- `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `page.tsx`
- `src/app/llms.txt/route.ts`
- `public/images/ordevia/*.png` (nové)
- `ORDEVIA.md` – nová časť „Obrázky", nové riadky v tabuľke overených tvrdení

**Pozor na**

- Obrazovky sú z **CRM pre tím kliniky**, nie z aplikácie pre pacientov.
  Nepoužívať ich pri texte o pacientovi.
- CRM nemá manifest, nie je to inštalovateľná aplikácia – na webe sa píše
  „v prehliadači na mobile", nikdy „stiahnite si aplikáciu".
- Nová verzia obrázkov musí mať rozmer 1040 × 1960 (inak upraviť `W`/`H`
  v `OrdeviaCrmPhones.tsx`). Postup je v `ORDEVIA.md`.

---

## 2026-09-24 – Ordevia Connect: nové posolstvo a stránka produktu

**Čo sa zmenilo**

- **Stránka `/sluzby/webova-aplikacia-ordevia` prepísaná** podľa klientskej
  brožúry Ordevia Connect (september 2026). Hlavné posolstvo
  „Najprv termín. Potom aplikácia.", sekcie: problém („Pacient nechce ďalší
  portál. Chce mať istotu."), objednanie bez účtu v 4 krokoch, pacient vs.
  tím (aplikácia Ordevia Connect a CRM Ordevia), ako začneme (pilot, poradie
  nasadenia, čo odmeriame), bezpečnosť a hranice, ukážka pre kliniky,
  prihlásenie pre pacientov, 8 nových FAQ.
- **Hlavná výzva je „Vyžiadať prístup do ukážky"** →
  `demo.ordevia.sk/login/vyziadat-pristup` (nová `ORDEVIA.demoUrl`).
  Kontaktný formulár zostáva ako druhá možnosť.
- **Logo Ordevie** – nový `src/components/OrdeviaLogo.tsx` (symbol Sweep Duo
  ako inline SVG prevzatý 1:1 z `ordevia-symbol.svg` + wordmark v Kanit 500).
  Použité na stránke, na homepage aj v náhľade telefónu.
- **Náhľad telefónu** zodpovedá reálnej aplikácii: obrazovka Domov, stav
  požiadavky „V riešení · na rade je klinika", spodná navigácia
  Domov · Termíny · Služby · Správy · Profil.
- **Homepage, menu, footer, `/sluzby`**: „Aplikácia Ordevia" → „Ordevia
  Connect", nové texty; na homepage namiesto prihlásenia pre pacientov odkaz
  na ukážku (homepage je pre kliniky, prihlásenie je v menu a footeri).
- **SEO/GEO**: nový titulok a popis v `ROUTES`, `WebApplication` schema má
  `featureList` (len overené funkcie) a `creator`, `llms.txt` má prepísanú
  sekciu Ordevia Connect vrátane odkazu na ukážku.
- **Dokumentácia**: nový [ORDEVIA.md](ORDEVIA.md) – kde je Ordevia na webe,
  adresy, posolstvo, tabuľka **čo web smie tvrdiť** (s dôkazom v kóde
  Ordevie) a čo nie. `SEO.md` a `CLAUDE.md` (nová konvencia) odkazujú naň.

**Prečo**

Ordevia nemá vlastný propagačný web, propaguje sa na mediconect.sk. Pôvodná
stránka hovorila o „klinike vo vrecku" a o aktivačnom kóde od kliniky, kým
nový produkt stojí na objednaní **bez účtu** a na spojení pacienta s tímom
(CRM) – stará stránka to protirečila. Web zároveň nesmie sľubovať viac, než
produkt vie: brožúry obsahujú aj produktový smer (diagnostika, Premium,
poistenie) a štandardy (HL7 FHIR, OWASP MASVS, WCAG 2.2 AA), ktoré v kóde
nie sú. Každé tvrdenie na stránke bolo preto overené v repozitári Ordevia.

**Dotknuté súbory**

- `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/Content.tsx`, `faq.ts`, `page.tsx`
- `src/components/OrdeviaLogo.tsx` (nový), `OrdeviaPhoneMockup.tsx`, `OrdeviaShowcase.tsx`,
  `SiteHeader.tsx`, `SiteFooter.tsx`
- `src/app/(marketing)/sluzby/Content.tsx`, `src/app/llms.txt/route.ts`, `src/lib/seo.ts`
- `ORDEVIA.md` (nový), `SEO.md`, `CLAUDE.md`

**Čo treba doplniť ručne**

- Po merge požiadať v Search Console o opätovnú indexáciu stránky Ordevie.
- **Obrázky mobilnej aplikácie** v PNG alebo SVG – sú vyžiadané, obrázky
  z PDF majú malé rozlíšenie. Dovtedy stránka používa ilustračný náhľad
  v CSS. Postup pri vložení je v `ORDEVIA.md`, sekcia 7.
- Rozhodnúť otvorené otázky v `ORDEVIA.md` (natívna mobilná aplikácia,
  nahrávanie dokumentov).

**Pozor na**

- Ukážka na demo.ordevia.sk je **CRM s fiktívnou klinikou**, nie aplikácia
  pre pacientov – texty pri výzve to tak aj hovoria.
- Formulár na deme funguje len na nasadení `demo-staging` (premenná
  `DEMO_VYZIADAT_PRISTUP=1`). Ak sa demo presunie, zmeniť `ORDEVIA.demoUrl`.
- URL stránky sa nemenila (je indexovaná), zmenil sa len popisok v menu
  a drobčekoch na „Ordevia Connect".

---

## 2026-09-24 – Zásady ochrany osobných údajov: ukážka softvéru Ordevia

**Čo sa zmenilo**

Do `/ochrana-osobnych-udajov` doplnené štyri bloky o ukážke (deme) Ordevie:

- sekcia 2 (rozsah údajov) – údaje pri žiadosti o prístup do ukážky,
- sekcia 3 – nový bod **3.5 Prístup do ukážky softvéru Ordevia a obchodný
  kontakt** (účel, súhlas podľa čl. 6 ods. 1 písm. a), odvolanie súhlasu,
  ukážka obsahuje len fiktívne údaje, hosť vystupuje pod pseudonymom),
- sekcia 4 (doba uchovávania) – ukážkový účet max. 12 mesiacov od
  posledného prihlásenia, kontakty max. 24 mesiacov od posledného kontaktu,
- sekcia 5 (príjemcovia) – sprostredkovatelia Supabase, Vercel a Resend
  a právny základ prenosu mimo EÚ (DPF alebo štandardné zmluvné doložky).

Pod zásady pridaný riadok s dátumom poslednej aktualizácie.

**Prečo**

Formulár „Vyžiadať prístup" na demo.ordevia.sk už zbiera osobné údaje
(meno, firma, e-mail, telefón) a automatický výmaz hostí beží od 21. 9. 2026.
Prevádzkovateľom je MediConect s.r.o., takže účel, lehoty a sprostredkovatelia
musia byť v zásadách na mediconect.sk – predtým tam o deme nebolo nič.
Zároveň je to predpoklad na to, aby web mohol na demo odkazovať.

Text vychádza z podkladu „Doplnenie zásad OU – Ordevia demo" (21. 9. 2026),
zmluvy so sprostredkovateľmi sú overené v zázname „DPA – Ordevia demo".

**Dotknuté súbory**

- `src/app/(marketing)/ochrana-osobnych-udajov/Content.tsx`

**Čo treba doplniť ručne**

- Stiahnuť DPA od Supabase, Vercel a Resend do firemnej dokumentácie GDPR
  a doplniť účel „Ukážka softvéru Ordevia a obchodný kontakt" do záznamu
  o spracovateľských činnostiach.
- 24-mesačná lehota pre kontakty platí aj pre e-maily s upozorneniami
  o záujemcoch v schránke – tie systém nemaže, treba ich raz ročne premazať
  ručne alebo nastaviť pravidlo v pošte.

**Pozor na**

- Lehoty 12/24 mesiacov musia sedieť s praxou v Ordevii (nočný výmaz hostí).
  Ak sa zmenia tam, treba ich zmeniť aj tu.
- Text nekontroloval advokát; pri väčšej kampani to podklad odporúča.

---

## 2026-09-23 – Skryté referencie (weby, ktoré sme robili)

**Čo sa zmenilo**

- Z homepage odstránená sekcia „Naše referencie" (`#referencie`) s kartami
  Aurel Clinic (`aurelclinic.sk`) a MUDr. Jozef Čajka (`drcajka.sk`)
  a tlačidlami „Navštíviť web".
- Komponent `src/components/ReferencesShowcase.tsx` zmazaný – nikde inde sa
  nepoužíval. Sekcia nie je len vizuálne skrytá: nie je v HTML, v JS bundli
  ani v structured data, takže ju nevidia ani vyhľadávače a AI crawlery.
- `BLOG.md`: referencie označené ako skryté, téma č. 20 (prípadová štúdia)
  zmenená na anonymizovanú.

**Prečo**

Na pokyn používateľa – referencie a odkazy na weby klientov sa nemajú na
webe zobrazovať vôbec.

**Dotknuté súbory**

- `src/app/(marketing)/HomeContent.tsx` – odstránený import a sekcia
- `src/components/ReferencesShowcase.tsx` – zmazaný
- `BLOG.md`

**Pozor na**

- Kotva `/#referencie` prestala existovať. V projekte na ňu nič neodkazovalo,
  externé odkazy by len skončili na vrchu homepage.
- Obnova: `git checkout 8e61d97 -- src/components/ReferencesShowcase.tsx`
  a vrátiť sekciu medzi „Case study" a „Proces" v `HomeContent.tsx`.

---

## 2026-09-12 – Blog na MDX + článok „Kde dnes pacienti hľadajú lekára?"

**Čo sa zmenilo**

- **Články sú teraz `.mdx` súbory** v `content/blog/`, načítava ich nový
  `src/lib/blog.ts` (frontmatter cez `gray-matter`, render cez
  `next-mdx-remote/rsc`, tabuľky cez `remark-gfm`). Jeden spoločný layout
  `src/app/(marketing)/blog/[slug]/page.tsx` pre všetky články
  (`generateStaticParams`, `generateMetadata`).
- **Nový výpis `/blog`**: `PageHero`, hlavný článok na celú šírku, mriežka
  kariet (`PostCard`), `CTABanner`. Vlastný footer výpisu aj článku zmazaný –
  stránky mali dva footre.
- **Autor článkov**: `content/authors.ts` (Tomáš Kuchta), box pod článkom
  (`AuthorBox`) a `Person` v `BlogPosting` schéme s rovnakým `@id` ako
  kontaktná osoba na homepage.
- **Komponenty pre články** (`src/components/blog/MdxComponents.tsx`):
  `Callout`, `MetricGrid`, `Quote`, `Steps`/`Step`, `FaqBlock`, `Source`;
  nadpisy dostávajú `id` pre obsah článku (`TableOfContents`). Zdieľanie
  (`ShareLinks`), súvisiace články, čas čítania.
- **Typografia článku** `.article-prose` v `globals.css` (bez pluginu
  `@tailwindcss/typography`).
- **SEO**: `seo.ts` má nové `metadataFor`, `webPageJsonLdFor`,
  `breadcrumbJsonLdFor` pre stránky mimo `ROUTES`; pôvodné funkcie na ne
  delegujú. Záznam starého článku z `ROUTES` odstránený. `sitemap.ts`
  a `llms.txt` pridávajú články automaticky. `FAQPage` z poľa `faq`.
- **Existujúca prípadová štúdia** prepísaná do MDX na rovnakej URL
  (`/blog/strategicka-reaktivacia-pacientskej-databazy`), opravený preklep
  „prevěnciu", dekoratívny SVG graf nahradený tabuľkou.
- **Nový článok** `content/blog/kde-dnes-pacienti-hladaju-lekara.mdx`
  (formát otázka, kategória Web a SEO). Všetky čísla majú zdroj: Eurostat
  `isoc_ci_ac_i` (SK 2025: 59,9 % hľadá zdravotné informácie online;
  2024: 28,6 % sa objednalo cez web), rater8 2025 report (USA, n = 1 008),
  Press Ganey 2023 (USA, n = 1 000). Americké dáta sú v texte označené.
- Dokumentácia: `BLOG.md` (stav realizácie, ako pridať článok, pravidlá
  obsahu), `SEO.md` (sekcia Blog, počet URL v sitemape), `CLAUDE.md`
  (konvencia pre články).

**Prečo**

Blog mal jeden článok ako 400-riadkový TSX a zoznam článkov natvrdo na troch
miestach. Pri cieli 15–25 článkov (`SEO.md`) to nebolo udržateľné. Teraz je
nový článok jeden súbor a všetko ostatné (metadata, canonical, sitemap,
llms.txt, drobčeky, schémy) vzniká samo. Téma prvého článku vybraná
používateľom z návrhov; autor Tomáš Kuchta, ceny sa nezverejňujú,
štatistiky len so zdrojom – všetko podľa pokynov používateľa.

**Dotknuté súbory**

- `content/blog/*.mdx`, `content/authors.ts` – nové
- `src/lib/blog.ts` – nový; `src/lib/seo.ts` – `*For` funkcie, zmazaný záznam článku
- `src/app/(marketing)/blog/page.tsx` – prepísaný; `blog/[slug]/page.tsx` – nový;
  `blog/strategicka-reaktivacia-pacientskej-databazy/page.tsx` – zmazaný
- `src/components/blog/` – `MdxComponents`, `PostCard`, `AuthorBox`,
  `TableOfContents`, `ShareLinks`
- `src/app/sitemap.ts`, `src/app/llms.txt/route.ts`, `src/app/globals.css`
- `package.json` – `next-mdx-remote`, `gray-matter`, `remark-gfm`
- `BLOG.md`, `SEO.md`, `CLAUDE.md`

**Čo treba doplniť ručne**

- Prejsť text nového článku – najmä odsek „Z našej praxe" v sekcii
  o slovenských hodnotiacich portáloch, ktorý je jediné tvrdenie bez zdroja.
- Doplniť `sameAs` autora v `content/authors.ts` (LinkedIn), keď bude.
- Po merge požiadať v Search Console o indexáciu `/blog` a nového článku.

**Pozor na**

- `src/lib/blog.ts` používa `node:fs` – import v klientskom komponente
  rozbije build. Hlavička a footer preto berú `ROUTES` zo `seo.ts`, nie odtiaľ.
- `TableOfContents` má `variant="inline"` (mobil) a `variant="sidebar"`
  (desktop); prvá verzia renderovala oba naraz a obsah bol na desktope dvakrát.
- Kampaň v prípadovej štúdii prebehla vo februári 2025, článok je
  publikovaný marcom 2026 – používateľ zatiaľ nepotvrdil, ktorý dátum je správny.

---

## 2026-09-12 – Návrh nového blogu

**Čo sa zmenilo**

- Nový dokument [BLOG.md](BLOG.md) – návrh, ako má vyzerať blog: čo o firme
  a značke hovorí projekt, audit súčasného blogu, cieľ, obsahová stratégia
  (4 formáty, 6 kategórií, 20 tém), technické riešenie (MDX + register
  v TypeScripte napojený na `ROUTES`), dizajn, etapy realizácie a otvorené
  otázky.
- `CLAUDE.md` – `BLOG.md` pridaný do mapy dokumentácie.
- Žiadna zmena kódu.

**Prečo**

Blog má dnes jeden článok napísaný ako 400-riadkový TSX a zoznam článkov
natvrdo na troch miestach (výpis, `ROUTES`, `Blog` schema). `SEO.md` uvádza,
že pre citovanie v AI vyhľadávačoch treba 15–25 článkov – to sa v dnešnej
podobe nedá udržať. Návrh je zapísaný do repozitára, aby rozhodnutie o smere
(MDX vs. CMS, autor, témy) bolo dohľadateľné aj po realizácii.

**Dotknuté súbory**

`BLOG.md` (nový), `CLAUDE.md`, `CHANGELOG.md`

**Čo treba doplniť ručne**

Odpovede na otvorené otázky v sekcii 8 dokumentu – najmä kto je autor článkov
a či sa môžu zverejniť cenové rozpätia a reálne dáta z kampaní.

---

## 2026-09-10 – Webová aplikácia Ordevia na webe

**Čo sa zmenilo**

- **Nová stránka služby** `/sluzby/webova-aplikacia-ordevia`: čo je Ordevia Connect,
  čo dáva pacientovi, ako ju nasadíme v ambulancii, blok s prihlásením pre
  pacientov a 5 častých otázok (odpovede sú vždy v HTML, nie v accordione).
- **Homepage**: nová sekcia `OrdeviaShowcase` hneď za službami – odkaz na stránku
  služby aj priamo na prihlásenie.
- **Menu**: v rozbaľovacom menu *Služby* oddelená položka „Aplikácia Ordevia"
  s označením *Nové* a pod ňou externý odkaz „Prihlásenie do aplikácie".
  To isté v mobilnom menu ako zvýraznený blok.
- **Footer**: pod popisom firmy karta „Aplikácia Ordevia" s odkazom na
  https://moja.ordevia.sk/prihlasenie. Stránka služby sa navyše sama objavila
  v stĺpci *Služby* (generuje sa z `ROUTES`).
- **`/sluzby`**: nová karta služby.
- **SEO/GEO**: nový záznam v `ROUTES` → metadata, canonical, sitemap (23 URL),
  drobčeky, `Service` schema a položka v `OfferCatalog`. Na stránke navyše
  `WebApplication` a `FAQPage` schema. `llms.txt` má novú sekciu s odkazom
  na aplikáciu. Detaily v [SEO.md](SEO.md).
- Adresa aplikácie je na jednom mieste – konštanta `ORDEVIA` v `src/lib/seo.ts`.

**Prečo**

Mediconect ponúka klinikám webovú aplikáciu Ordevia Connect pre ich pacientov,
no web o nej doteraz mlčal. Pacienti potrebujú rýchly vstup na prihlásenie
(menu, footer), kliniky zase stránku, kde zistia, čo aplikácia vie a čo pre ne
urobíme. Samostatná stránka – nie len holý odkaz – je dôležitá pre vyhľadávače
a AI: externý odkaz by im nepovedal, že Ordevia patrí k ponuke Mediconectu.

Ordevia je v menu *Služby*, nie ako samostatná položka v hornej lište:
pri šírke 1024 px zostáva medzi logom a menu len ~27 px, ďalšia položka
by hlavičku rozbila.

**Dotknuté súbory**

- `src/lib/seo.ts` – konštanta `ORDEVIA`, záznam v `ROUTES`
- `src/app/(marketing)/sluzby/webova-aplikacia-ordevia/` – `page.tsx`, `Content.tsx`, `faq.ts`
- `src/components/OrdeviaShowcase.tsx`, `src/components/OrdeviaPhoneMockup.tsx` – nové
- `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`
- `src/app/(marketing)/HomeContent.tsx`, `src/app/(marketing)/sluzby/Content.tsx`
- `src/app/llms.txt/route.ts`, `SEO.md`

**Čo treba doplniť ručne**

- **Prejsť texty.** Obsah vychádza len z verejnej prihlasovacej stránky
  moja.ordevia.sk (termíny, pokyny, komunikácia, prihlásenie cez Google/e-mail,
  aktivačný kód, Supabase Auth). Treba doplniť reálne funkcie, prípadne cenu
  a upraviť kroky nasadenia podľa skutočnosti.
- **Náhľad aplikácie** je ilustračný mockup v CSS (`OrdeviaPhoneMockup`) s vymyslenými
  údajmi. Keď bude k dispozícii reálny screenshot, oplatí sa ho nahradiť.
- `ordevia.sk` (bez `moja.`) momentálne vracia certifikát inej domény. Ak bude mať
  Ordevia vlastný prezentačný web, pridať naň odkaz.

**Pozor na**

- FAQ je v samostatnom `faq.ts`, nie v `Content.tsx`. Export z modulu označeného
  `'use client'` je v server componente len klientska referencia, nie reálne pole,
  takže `page.tsx` by z neho FAQPage schému nepostavil.
- Externé odkazy na aplikáciu majú `rel="noopener"` **bez** `noreferrer` zámerne –
  aby analytika Ordevie videla, že návštevník prišiel z mediconect.sk.

---

## 2026-09-10 – Vetvy sa po merge nemažú

**Čo sa zmenilo**

Do pravidla č. 1 v `CLAUDE.md` pridané: vetvy sa po merge **nemažú** – ani na
GitHube, ani lokálne. Overené, že v repozitári je vypnuté automatické mazanie
vetiev po merge (`delete_branch_on_merge: false`).

**Prečo**

Používateľ chce mať históriu práce zachovanú aj vo forme vetiev, nielen
v commitoch na `main`. Vetva z PR #1 (`docs/pravidlo-vetvy-a-pr`) bola po merge
zmazaná – posledný commit vetvy je `439788a`, dá sa obnoviť.

**Dotknuté súbory**

`CLAUDE.md`, `CHANGELOG.md`

**Pozor na**

`gh pr merge` spúšťať **bez** `--delete-branch` a v GitHube po merge neklikať
na tlačidlo „Delete branch".

---

## 2026-09-09 – Testovaci commit pre overenie Vercel nasadenia

**Čo sa zmenilo**

- Iba tento záznam v `CHANGELOG.md`. Žiadna zmena kódu ani obsahu webu.
- Druhý testovací push (`docs: testovaci commit pre overenie Vercel nasadenia 2`)
  pridal len túto vetu – overenie, či sa deploy spúšťa opakovane.

**Prečo**

Overenie, či je repozitár správne prepojený s Vercelom a či push do `main`
skutočne spúšťa produkčné nasadenie. Bez takého testu nie je jasné, či sa
zmeny na web vôbec dostávajú.

**Dotknuté súbory**

`CHANGELOG.md`

**Pozor na**

Tento commit ide výnimočne priamo do `main` – na výslovný pokyn používateľa,
pretože zmyslom je práve spustenie deploy pipeline. Bežné zmeny naďalej
idú cez vetvu a pull request.

---

## 2026-09-08 – Zavedenie práce vo vetvách a cez pull requesty

**Čo sa zmenilo**

- Do `CLAUDE.md` pridané pravidlo č. 1: východiskový postup je nová vetva
  a pull request, nie commit priamo do `main`.
- Doplnená konvencia pomenovania vetiev (`feat/`, `fix/`, `refactor/`, `docs/`)
  a postup od založenia vetvy po otvorenie PR.
- Doterajšie pravidlo o dokumentovaní zmien prečíslované na pravidlo č. 2.

**Prečo**

Predchádzajúci SEO refaktor (58 súborov) išiel commitom priamo do `main`
a rovno sa pushol. Pri zásahu takého rozsahu to znamená, že sa zmena nedá
prezrieť pred nasadením a push môže rovno spustiť produkčné nasadenie.
Používateľ chce mať väčšie zmeny pod kontrolou cez PR a priamy commit
do `main` povoliť len tam, kde to sám povie – typicky pri dodatočnej
dokumentácii.

**Dotknuté súbory**

`CLAUDE.md`, `CHANGELOG.md`

**Pozor na**

Priamo do `main` sa commituje len na výslovný pokyn používateľa. Bez neho
vždy vetva a PR, aj pri zmenách, ktoré sa zdajú triviálne.

---

## 2026-09-08 – Zavedenie povinnej dokumentácie zmien

**Čo sa zmenilo**

- Pridaný `CLAUDE.md` s konvenciami projektu a pravidlom, že každý zásah
  do kódu sa zapisuje do dokumentácie.
- Založený tento `CHANGELOG.md`.

**Prečo**

Doteraz sa dôvody zmien nikde nezaznamenávali. Z kódu sa spätne nedá vyčítať,
prečo je niečo riešené práve tak – napríklad prečo je každá stránka rozdelená
na `page.tsx` a `Content.tsx`, alebo prečo accordion nepoužíva `framer-motion`.
Bez toho sa dá pri ďalšej úprave omylom vrátiť späť oprava, ktorá niečo riešila.

**Dotknuté súbory**

`CLAUDE.md`, `CHANGELOG.md`

---

## 2026-09-08 – Kompletná oprava SEO a GEO základov

Commit `d932da0`. Podrobný audit a popis fungovania je v [SEO.md](SEO.md).

**Čo sa zmenilo**

Kritické opravy:

- Odstránený `alternates.canonical` z root layoutu.
- Všetkých 22 stránok dostalo vlastnú metadatu; klientske stránky rozdelené
  na server `page.tsx` + client `Content.tsx`.
- `sitemap.xml` má 22 URL namiesto 4.
- Pridaná GA4 analytika s Consent Mode v2 napojená na existujúcu cookie lištu.
- Pripravené meta tagy pre Search Console a Bing Webmaster Tools.
- Opravený 404 obrázok na `/o-nas` a nesediaci `alt` pri fotke tímu.

Structured data:

- `BreadcrumbList` + vizuálne drobčeky na každej stránke.
- `Service` schema na 7 servisných stránkach + `OfferCatalog`.
- `BlogPosting` s `datePublished`/`dateModified`, `Blog`, `Person`.
- `Organization`/`LocalBusiness` rozšírené o typ `ProfessionalService`,
  IČO, IČ DPH, `foundingDate` a `sameAs`.
- `FAQPage` z 11 otázok.

GEO:

- FAQ odpovede sú v DOM vždy, vrátane všetkých troch kategórií.
- `llms.txt` prepísaný podľa špecifikácie a generovaný dynamicky zo `ROUTES`.
- `robots.txt` povoľuje 16 AI crawlerov, `/dakujeme` dostalo `noindex`.

Ostatné:

- Footer má 21 interných odkazov namiesto 4.
- Kanit sa načítaval 3×, teraz raz. Poppins odstránený.

**Prečo**

- **Canonical v root layoute** sa dedil do všetkých podstránok a oznamoval
  Googlu, že kanonickou verziou každej stránky je domovská stránka. Web si tým
  aktívne de-indexoval vlastné podstránky.
- **Chýbajúca metadata** – všetky stránky boli `'use client'` a z takého
  komponentu sa `metadata` exportovať nedá. 16 stránok malo vo výsledkoch
  vyhľadávania identický titulok aj popis, čo Google vyhodnocuje ako duplicitu.
- **FAQ odpovede** boli odmontované cez `AnimatePresence`, kým bol accordion
  zbalený, takže vôbec neexistovali v HTML. Nevideli ich vyhľadávače ani AI
  crawlery, ktoré nespúšťajú JavaScript.
- **Trojité načítanie Kanitu** obsahovalo natvrdo zapísanú Google URL s číslom
  verzie, ktorá by po rotácii na strane Googlu začala vracať 404.

**Dotknuté súbory**

Nové: `src/lib/seo.ts`, `src/components/JsonLd.tsx`, `src/components/Analytics.tsx`,
`src/app/(marketing)/faq.ts`, `src/app/llms.txt/route.ts`, `SEO.md`, `.env.example`,
21× `page.tsx` a 21× `Content.tsx`.

Upravené: `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`,
`src/app/globals.css`, `src/components/PageHero.tsx`, `src/components/SiteFooter.tsx`,
blogové stránky.

Zmazané: `public/llms.txt` (nahradené dynamickou routou).

**Čo treba doplniť ručne**

1. `NEXT_PUBLIC_GA_ID` a overovacie reťazce – v `.env.local` **aj v hostingu**.
2. Overiť doménu v Google Search Console a odoslať sitemapu.
3. Založiť Google Business Profile s NAP zhodným s footerom.
4. Doplniť `SOCIAL_PROFILES` v `src/lib/seo.ts` – zatiaľ prázdne pole.

Detaily v [SEO.md, časť 4](SEO.md#4-čo-treba-doplniť-ručne).

**Pozor na**

- Nikdy nepridávať `alternates.canonical` do `src/app/layout.tsx`.
- Nové stránky pridávať do `ROUTES` v `src/lib/seo.ts`, inak nebudú mať
  metadatu ani sa nedostanú do sitemapy.
- Rozbaľovací obsah musí zostať v DOM.

**Neoverené**

Rozbaľovacia animácia FAQ accordionu nebola overená v reálnom prehliadači –
náhľadový panel vo vývojovom prostredí stránku nevykresľoval. Štruktúra
(11 otázok, `aria-expanded`, prepínanie kategórií) overená cez DOM.
