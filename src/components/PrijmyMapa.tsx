import Ikona from '@/components/Ikona';

/**
 * Mapa vzťahov pre stránku Samoplatcovské služby: kto službu platí (vľavo),
 * ambulancia v strede a kadiaľ služba ide k pacientovi (vpravo, Ordevia).
 * Rovnaký vizuálny jazyk ako PartnerDiagram: tmavý podklad, farby priamo
 * (na webe je `white` tmavý atrament). Desktop: SVG čiary + HTML popisky
 * v percentách (viewBox 1000 × 560). Mobil: dva zoznamy pod sebou.
 * Obe verzie sú v DOM vždy.
 */

const DARK = '#041D2C';
const PANEL = '#0B2B3D';
const ACCENT = '#4CADB6';
const TEXT = '#FAFAF8';

type Uzol = { icon: string; title: string; text: string; y: number; soon?: boolean };

const PLATITELIA: Uzol[] = [
    { icon: 'users', title: 'Pacient', text: 'posudky, diagnostika, programy', y: 110 },
    { icon: 'briefcase', title: 'Zamestnávateľ', text: 'pracovné prehliadky v blokoch', y: 225 },
    { icon: 'target', title: 'Športový klub', text: 'prehliadky a potvrdenia', y: 340 },
    { icon: 'shield', title: 'Komerčná poisťovňa', text: 'správy a vyšetrenia na objednávku', y: 455 },
];

const CESTA: Uzol[] = [
    { icon: 'lupa', title: 'Web ambulancie', text: 'služba, cena a podmienky', y: 110 },
    { icon: 'telefon', title: 'Ordevia Conect', text: 'objednanie online, pripomienka, príprava', y: 225 },
    { icon: 'bar', title: 'Ordevia CRM', text: 'dopyty, rezervácie, návratnosť', y: 340 },
    { icon: 'repeat', title: 'Návrat pacienta', text: 'pozvánka na prevenciu', y: 455, soon: true },
];

const CX = 500;
const CY = 282;
const R = 92;
const LX = 255; // pravý okraj ľavých uzlov
const RX = 745; // ľavý okraj pravých uzlov

const pct = (x: number, y: number) => ({ left: `${x / 10}%`, top: `${(y / 560) * 100}%` });

function UzolKarta({ u, align }: { u: Uzol; align: 'left' | 'right' }) {
    return (
        <div className={`flex items-center gap-3 ${align === 'right' ? 'flex-row' : 'flex-row-reverse text-right'}`}>
            <Ikona name={u.icon} size={22} />
            <div>
                <p className="font-kanit font-semibold text-[15px] leading-tight" style={{ color: TEXT }}>
                    {u.title}
                    {u.soon && <span className="ml-2 align-middle text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full" style={{ background: '#FAFAF8', color: DARK }}>pripravujeme</span>}
                </p>
                <p className="text-[12.5px] font-stolzl leading-snug" style={{ color: 'rgba(250,250,248,0.65)' }}>{u.text}</p>
            </div>
        </div>
    );
}

export default function PrijmyMapa() {
    return (
        <section className="relative z-10 py-8">
            <div className="max-w-7xl mx-auto px-3 lg:px-8">
                <div className="relative rounded-[2rem] overflow-hidden py-14" style={{ backgroundColor: DARK, color: TEXT }}>
                    <div
                        aria-hidden
                        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] aspect-square rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(76,173,182,0.22) 0%, rgba(76,173,182,0) 62%)' }}
                    />
                    <div className="relative px-6 lg:px-10">
                        <div className="max-w-3xl mb-10">
                            <span className="text-sm font-bold uppercase tracking-widest block mb-3 font-kanit" style={{ color: ACCENT }}>Mapa vzťahov</span>
                            <h2 className="text-3xl lg:text-4xl font-bold font-kanit mb-4" style={{ color: TEXT }}>Kto službu platí a kadiaľ ide k pacientovi</h2>
                            <p className="font-stolzl leading-relaxed" style={{ color: 'rgba(250,250,248,0.7)' }}>
                                Každý platiteľ potrebuje inú cenu, doklad aj ponuku. Cesta k pacientovi je však vždy rovnaká a vedie cez Ordeviu.
                            </p>
                        </div>

                        {/* Desktop */}
                        <div className="hidden lg:block relative w-full" style={{ aspectRatio: '1000 / 560' }}>
                            <svg viewBox="0 0 1000 560" className="absolute inset-0 w-full h-full" aria-hidden>
                                <defs>
                                    <marker id="pm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                                        <path d="M0 0 L10 5 L0 10 z" fill={ACCENT} />
                                    </marker>
                                </defs>
                                <circle cx={CX} cy={CY} r={R + 40} fill="none" stroke={ACCENT} strokeOpacity="0.18" strokeDasharray="4 6" />
                                {PLATITELIA.map((u) => (
                                    <path key={u.title} d={`M ${LX + 12} ${u.y} C ${LX + 110} ${u.y}, ${CX - R - 80} ${CY}, ${CX - R - 4} ${CY + (u.y - CY) * 0.35}`}
                                        fill="none" stroke={ACCENT} strokeOpacity="0.55" strokeWidth="1.6" markerEnd="url(#pm-arrow)" />
                                ))}
                                {CESTA.map((u) => (
                                    <path key={u.title} d={`M ${CX + R + 4} ${CY + (u.y - CY) * 0.35} C ${CX + R + 80} ${CY}, ${RX - 110} ${u.y}, ${RX - 12} ${u.y}`}
                                        fill="none" stroke={ACCENT} strokeOpacity={u.soon ? '0.3' : '0.55'} strokeWidth="1.6"
                                        strokeDasharray={u.soon ? '5 5' : undefined} markerEnd="url(#pm-arrow)" />
                                ))}
                                <circle cx={CX} cy={CY} r={R} fill={PANEL} stroke={ACCENT} strokeWidth="2" />
                            </svg>

                            <div className="absolute -translate-x-1/2 -translate-y-1/2 text-center w-[15%]" style={pct(CX, CY)}>
                                <p className="font-kanit font-semibold text-lg leading-tight" style={{ color: TEXT }}>Vaša ambulancia</p>
                                <p className="text-[12px] font-stolzl mt-1" style={{ color: 'rgba(250,250,248,0.65)' }}>7 zdrojov príjmu
                                    <br />vlastný cenník</p>
                            </div>

                            <p className="absolute text-xs uppercase tracking-widest font-kanit font-bold" style={{ ...pct(LX, 30), transform: 'translateX(-100%)', color: ACCENT }}>Kto platí</p>
                            <p className="absolute text-xs uppercase tracking-widest font-kanit font-bold" style={{ ...pct(RX, 30), color: ACCENT }}>Kadiaľ služba ide</p>

                            {PLATITELIA.map((u) => (
                                <div key={u.title} className="absolute -translate-y-1/2 w-[24%]" style={{ ...pct(LX, u.y), transform: 'translate(-100%, -50%)' }}>
                                    <UzolKarta u={u} align="left" />
                                </div>
                            ))}
                            {CESTA.map((u) => (
                                <div key={u.title} className="absolute -translate-y-1/2 w-[24%]" style={pct(RX, u.y)}>
                                    <UzolKarta u={u} align="right" />
                                </div>
                            ))}
                        </div>

                        {/* Mobil */}
                        <div className="lg:hidden grid gap-8">
                            <div>
                                <p className="text-xs uppercase tracking-widest font-kanit font-bold mb-4" style={{ color: ACCENT }}>Kto platí</p>
                                <div className="grid gap-4">{PLATITELIA.map((u) => <UzolKarta key={u.title} u={u} align="right" />)}</div>
                            </div>
                            <div className="rounded-2xl p-5 text-center" style={{ background: PANEL, border: `1px solid ${ACCENT}` }}>
                                <p className="font-kanit font-semibold text-lg">Vaša ambulancia</p>
                                <p className="text-sm font-stolzl" style={{ color: 'rgba(250,250,248,0.65)' }}>7 zdrojov príjmu · vlastný cenník</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest font-kanit font-bold mb-4" style={{ color: ACCENT }}>Kadiaľ služba ide</p>
                                <div className="grid gap-4">{CESTA.map((u) => <UzolKarta key={u.title} u={u} align="right" />)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
