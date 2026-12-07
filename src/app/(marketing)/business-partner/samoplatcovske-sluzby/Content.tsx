'use client';

import PillarPage from '@/components/PillarPage';
import { FileText, Wallet, MapPin, Scale, Building2, Globe, MessageSquare, LineChart } from 'lucide-react';
import { trail } from '@/lib/seo';

/**
 * Business partner → Samoplatcovské služby.
 * Obsah zo štúdie Mediconect „Samoplatcovské služby v slovenskej ambulancii“
 * (29. 11. 2026): text vstupnej stránky (str. 5), režimy platiteľa (str. 4),
 * modelové pracoviská (str. 6). Ceny Mediconectu ani rozpočty na reklamu sa
 * nezverejňujú (v štúdii sú to hypotézy na obchodný test).
 */

type Model = {
    name: string;
    service: string;
    price: number;
    cost: number;
    visits: number;
};

const MODELS: Model[] = [
    { name: 'Všeobecný lekár', service: 'pracovná prehliadka pre firmu', price: 35, cost: 18, visits: 20 },
    { name: 'Špecialista s prístrojom', service: 'vyšetrenie mimo hradeného rozsahu', price: 95, cost: 40, visits: 20 },
];

const eur = (n: number) => `${n.toLocaleString('sk-SK')} €`;

function ModelCard({ m }: { m: Model }) {
    const contribution = m.price - m.cost;
    const costPct = Math.round((m.cost / m.price) * 100);
    return (
        <div className="glass rounded-3xl p-7 border border-white/5 flex flex-col gap-5">
            <div>
                <span className="text-teal text-xs font-bold uppercase tracking-widest font-kanit">{m.name}</span>
                <p className="text-xl font-semibold font-kanit mt-1">{m.service}</p>
            </div>
            <div>
                <div className="flex justify-between text-sm font-stolzl text-white/55 mb-2">
                    <span>Cena {eur(m.price)}</span>
                    <span>na jednu návštevu</span>
                </div>
                <div className="flex h-12 rounded-xl overflow-hidden text-sm font-semibold font-kanit">
                    <div className="flex items-center justify-center bg-[#D9DEE1] text-[#2E3C44]" style={{ width: `${costPct}%` }}>
                        náklady {eur(m.cost)}
                    </div>
                    <div className="flex items-center justify-center bg-[#4CADB6] text-[#041D2C]" style={{ width: `${100 - costPct}%` }}>
                        príspevok {eur(contribution)}
                    </div>
                </div>
                <p className="text-xs text-white/45 font-stolzl mt-2">Náklady: práca lekára a sestry, materiál a ďalšie priame náklady.</p>
            </div>
            <div className="flex items-end justify-between border-t border-white/10 pt-5">
                <div>
                    <span className="text-white/55 text-sm font-stolzl block">{m.visits} návštev mesačne</span>
                    <span className="text-3xl font-bold font-kanit">{eur(contribution * m.visits)}</span>
                </div>
                <span className="text-white/45 text-sm font-stolzl text-right">príspevok
                    <br />za mesiac</span>
            </div>
        </div>
    );
}

function Economics() {
    return (
        <section className="py-20 relative z-10">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-teal text-sm font-bold uppercase tracking-widest block mb-3 font-kanit">Modelový výpočet</span>
                    <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4">Dve služby, dva rôzne príspevky</h2>
                    <p className="text-white/55 max-w-2xl mx-auto font-stolzl">
                        Vyššia cena neznamená automaticky vyšší zisk. Rozhoduje, čo z ceny zostane a či má ambulancia na službu voľný čas.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    {MODELS.map((m) => <ModelCard key={m.name} m={m} />)}
                </div>
                <p className="text-center text-xs text-white/45 font-stolzl mt-6">
                    Modelový výpočet pri voľnej kapacite, nie výsledok konkrétnej ambulancie. Ak je kalendár plný, odpočítava sa aj výkon, ktorý nový termín vytlačí.
                </p>
            </div>
        </section>
    );
}

export default function SamoplatcovskeContent() {
    return (
        <PillarPage
            breadcrumbs={trail('/business-partner/samoplatcovske-sluzby')}
            badge="Business partner · Samoplatcovské služby"
            title="Ktoré samoplatcovské služby sa vašej ambulancii oplatia?"
            subtitle="Prejdeme váš cenník, náklady a voľné termíny. Vyberieme jednu službu a ukážeme vám, koľko návštev potrebuje na pokrytie nákladov."
            intro={{
                heading: <>Rozhoduje príspevok z návštevy, <span className="text-gradient">nie cena v cenníku.</span></>,
                text: 'Služba za 95 € nemusí ambulancii priniesť viac ako posudok za 35 €. Rozhoduje, čo z ceny zostane po práci lekára a sestry, materiáli či laboratóriu, a či je na službu voľný čas. Preto najprv overíme, kto službu platí a či ju smiete účtovať, spočítame príspevok a bod zvratu, a až potom ju ponúkneme pacientom alebo firmám.',
            }}
            audience={[
                ['Všeobecný lekár s voľnou kapacitou', 'Pracovné prehliadky pre miestne firmy, posudky a potvrdenia na konkrétny účel.'],
                ['Špecialista s vlastným vybavením', 'Napríklad dermatoskopia, záťažové vyšetrenie, fyzioterapia či dentálna hygiena s jasnou cenou a rozsahom.'],
                ['Ambulancia s poradňou alebo terapeutom', 'Voľný kalendár konkrétneho odborníka, napríklad nutričného terapeuta.'],
            ]}
            steps={[
                { title: 'Vstupný rozhovor', detail: 'Jedna potreba, voľný čas a kto službu ponesie.', output: 'Zoznam podkladov', who: 'Osobný partner' },
                { title: 'Analýza', detail: 'Najviac tri služby: čas, príspevok, lokálne ceny a platiteľ.', output: 'Karta služby s bodom zvratu', who: 'Osobný partner, analytik' },
                { title: 'Zavedenie', detail: 'Text na web, cena, pokyny pre pacienta, scenár pre sestru.', output: 'Služba pripravená na ponuku', who: '+ tím ambulancie' },
                { title: 'Vyhodnotenie', detail: 'Dopyty, absolvované návštevy, obsadenosť a príspevok.', output: 'Rozhodnutie pokračovať alebo zastaviť', who: 'Osobný partner' },
            ]}
            services={[
                { icon: <FileText size={22} />, title: 'Karta služby', text: 'Názov, účel, kto ju vykoná, rozsah a výluky, platiteľ, cena, doklad a dátum revízie.' },
                { icon: <Scale size={22} />, title: 'Kto službu platí', text: 'Pacient, zamestnávateľ, športový klub alebo čiastočne poisťovňa. Za plne hradený výkon pacient neplatí.' },
                { icon: <MapPin size={22} />, title: 'Lokálne ceny', text: 'Porovnanie s poskytovateľmi v okolí. Rovnaký posudok stojí v jednom kraji o polovicu viac ako v druhom.' },
                { icon: <Wallet size={22} />, title: 'Príspevok a bod zvratu', text: 'Koľko zostane z jednej návštevy a koľko návštev mesačne služba potrebuje.' },
                { icon: <Building2 size={22} />, title: 'Ponuka pre firmy', text: 'Jednostranová ponuka, profil vhodnej firmy a skúšobný blok pracovných prehliadok.' },
                { icon: <Globe size={22} />, title: 'Ponuka pre pacientov', text: 'Stránka služby s cenou a podmienkami. Vlastným pacientom len so súhlasom a nikdy podľa diagnózy.' },
                { icon: <MessageSquare size={22} />, title: 'Scenár pre sestru', text: 'Čo povedať pri telefóne a v čakárni, aby služba nepôsobila ako nátlak.' },
                { icon: <LineChart size={22} />, title: 'Meranie', text: 'Zdroj dopytu, termín, absolvovaná a uhradená návšteva. Nie kliknutia.' },
            ]}
            extra={<Economics />}
            example={{
                label: 'Modelová situácia',
                text: 'Všeobecný lekár má popoludní dve voľné hodiny a v okolí výrobnú firmu, ktorá posiela zamestnancov na prehliadky inam. Overíme kategóriu prác a jeho kompetenciu, porovnáme ceny v kraji a spočítame príspevok z návštevy. Firme pripravíme ponuku skúšobného bloku a po troch mesiacoch podľa čísel rozhodneme, či pokračovať.',
            }}
            outputs={[
                'Služby zoradené podľa príspevku a voľnej kapacity',
                'Karta služby s platiteľom, cenou a bodom zvratu',
                'Text na web, pokyny pre pacienta a scenár pre sestru',
                'Mesačný prehľad návštev a príspevku',
            ]}
            links={[
                { label: 'Efektívna ambulancia', text: 'Procesy, tím, vyťaženie hodín a čísla praxe.', href: '/business-partner/efektivna-a-ziskova-ambulancia' },
                { label: 'Databáza pacientov', text: 'Kedy sa kartotéka mení na aktívum.', href: '/blog/databaza-pacientov-aktivum' },
                { label: 'Ordinačný index', text: 'Mapa ambulancie a plán ďalších krokov.', href: '/ordinacny-index' },
            ]}
            legal="Ceny v príkladoch pochádzajú z verejných cenníkov ambulancií (prieskum Mediconect, november 2026). Modelové výpočty nie sú výsledkom konkrétnej ambulancie. Oprávnenosť úhrady posudzuje poskytovateľ pri každej službe zvlášť; formulácia „na vlastnú žiadosť“ sama osebe oprávnenie na poplatok nevytvára. Cenník poskytovateľ zverejňuje a jeho zmeny oznamuje samosprávnemu kraju."
            cta={{
                title: 'Prejdite cenník s konzultantom',
                description: 'Prejdeme váš cenník, náklady a voľné termíny a vyberieme jednu službu s jasným bodom zvratu.',
            }}
        />
    );
}
