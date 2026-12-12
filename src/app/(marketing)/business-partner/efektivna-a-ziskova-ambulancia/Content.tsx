'use client';

import PillarPage from '@/components/PillarPage';
import { ClipboardCheck, SlidersHorizontal, Wrench, LineChart } from 'lucide-react';
import { trail } from '@/lib/seo';
import UhradyExtra, { UhradyDiagram } from './UhradyExtra';

/**
 * Business partner → Efektívna a zisková ambulancia.
 * Od 12. 12. 2026 je ťažiskom služba „Kontrola vykazovania a úhrad“ (úhrady od
 * zdravotných poisťovní). Doterajšie oblasti efektívnej ambulancie ostali ako
 * pás „Ďalšie oblasti“ v UhradyExtra.tsx. Bez sľubov konkrétnej sumy alebo percenta,
 * bez čísel; vykazujú sa len skutočne poskytnuté výkony.
 */
export default function EfektivnaContent() {
    return (
        <PillarPage
            breadcrumbs={trail('/business-partner/efektivna-a-ziskova-ambulancia')}
            badge="Business partner · Efektívna a zisková ambulancia"
            title="Každý odpracovaný výkon má byť aj uhradený."
            subtitle="Skontrolujeme, ako vaša ambulancia vykazuje dávky zdravotným poisťovniam, nájdeme chyby a nezúčtované výkony a navrhneme opravy. Cieľom je vyšší podiel výkonov, ktoré poisťovňa uzná a uhradí."
            image={{ src: '/images/business-partner/uhrady-poistovne-v1.webp', alt: 'Lekárka pri notebooku v ambulancii kontroluje vykazovanie' }}
            lead={<UhradyDiagram />}
            intro={{
                heading: <>Peniaze neunikajú len tam, kde chýbajú pacienti. <span className="text-gradient">Unikajú aj medzi výkonom a platbou.</span></>,
                text: 'Výkon sa odvedie, no zapíše sa neúplne alebo s chybným údajom. Poisťovňa ho vráti alebo neuzná a oprava sa nepodá. V zabehnutej ambulancii si to nikto nevšimne, pretože nikto nemá čas porovnať odvedenú prácu s uhradenou. My to urobíme za vás.',
            }}
            audience={[
                ['Ambulancia, ktorej sa dávky často vracajú', 'Riadky sa vracajú alebo neuznávajú a nikto presne nevie prečo.'],
                ['Ambulancia po zmene softvéru alebo personálu', 'Nový systém alebo nová sestra pri vykazovaní prinášajú nové chyby.'],
                ['Lekár pred predajom alebo odovzdaním praxe', 'Čistý stav vykazovania je dôveryhodnejší podklad pre kupujúceho.'],
            ]}
            steps={[
                { title: 'Úvodný rozhovor', detail: 'Ako vykazujete, čo vám poisťovne vracajú a čo vás trápi.', output: 'Dohodnutý rozsah kontroly', who: 'Osobný partner' },
                { title: 'Kontrola vzorky', detail: 'Dohoda o spracúvaní údajov a preverenie dávok za zvolené obdobie.', output: 'Prehľad miest, kde unikajú úhrady', who: 'Osobný partner, analytik' },
                { title: 'Návrh optimalizácie a opráv', detail: 'Čo zmeniť pri vykazovaní a ktoré dávky opraviť a podať znova.', output: 'Zoznam chýb a plán opráv', who: '+ tím ambulancie' },
                { title: 'Zavedenie a sledovanie', detail: 'Opravy, nastavenie postupov a mesačný prehľad úhrad.', output: 'Mesačný prehľad vykázané / uhradené / zamietnuté', who: 'Osobný partner' },
            ]}
            services={[
                { icon: <ClipboardCheck size={22} />, title: 'Kontrola vykazovania', text: 'Preveríme dávky za zvolené obdobie voči dokumentácii a pravidlám poisťovní.' },
                { icon: <SlidersHorizontal size={22} />, title: 'Návrh optimalizácie', text: 'Navrhneme, čo a ako vykazovať a čo zmeniť v ambulancii, aby chyby nevznikali.' },
                { icon: <Wrench size={22} />, title: 'Oprava chýb', text: 'Pripravíme opravy a opakované podania. Právne posúdenie sporov patrí advokátovi.' },
                { icon: <LineChart size={22} />, title: 'Sledovanie úhrad', text: 'Mesačne uvidíte, čo ste vykázali, čo vám poisťovňa uhradila a čo vrátila.' },
            ]}
            extra={<UhradyExtra />}
            example={{
                label: 'Modelová situácia (fiktívna)',
                text: 'Všeobecný lekár si všimne, že časť vykázaných riadkov sa mesiac čo mesiac vracia a nikto ich neopravuje. Po kontrole vzorky sa ukáže, že za tým stoja dve opakujúce sa chyby v nastavení vykazovania. Ambulancia ich odstráni, opraví a znova podá, čo sa dá, a vrátené riadky potom sleduje každý mesiac.',
            }}
            outputs={[
                'Prehľad miest, kde ambulancia prichádza o úhrady',
                'Zoznam chýb s návrhom opráv',
                'Pripravené opravy a opakované podania',
                'Mesačný prehľad vykázané / uhradené / zamietnuté',
            ]}
            links={[
                { label: 'Samoplatcovské služby', text: 'Príjmy mimo poisťovne, ktoré sa oplatia.', href: '/business-partner/samoplatcovske-sluzby' },
                { label: 'Automatizácie a AI', text: 'Objednávanie, pripomienky a menej administratívy.', href: '/sluzby/crm-a-automatizacie' },
                { label: 'Predaj kmeňa a praxe', text: 'Čistý stav vykazovania pred odovzdaním praxe.', href: '/business-partner/predaj-kmena-a-praxe' },
                { label: 'Správa podnikateľských rizík', text: 'Ochrana prevádzky, príjmu a údajov.', href: '/business-partner/sprava-podnikatelskych-rizik' },
            ]}
            legal="Kontrola vykazovania a úhrad nie je právna služba ani záruka výsledku. Výsledok závisí od stavu vykazovania v konkrétnej ambulancii. Spory so zdravotnou poisťovňou posudzuje advokát."
            cta={{
                title: 'Koľko z odvedenej práce sa vám skutočne vráti?',
                description: 'Prejdeme vaše vykazovanie a povieme vám, kde sa oplatí pozrieť ako prvé. Úvodný rozhovor je bezplatný.',
            }}
        />
    );
}
