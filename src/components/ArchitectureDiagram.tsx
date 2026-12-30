import type { DiagramId } from '../data/portfolio';

interface ArchitectureDiagramProps {
  diagramId: DiagramId;
  caption: string;
}

const STROKE_BOX = 'rgba(255,255,255,0.22)';
const STROKE_LINE = 'rgba(255,255,255,0.34)';
const FILL_NODE = '#16191e';
const FILL_ACCENT = 'rgba(224,159,62,0.12)';
const FILL_LIVE = 'rgba(52,211,153,0.1)';
const TEXT_MAIN = '#f1f2ee';
const TEXT_SUB = '#9ea4ae';
const ACCENT = '#e09f3e';
const LIVE = '#34d399';
const BLUE = '#60a5fa';

function RduDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 460 220"
      role="img"
      aria-labelledby="diag-rdu-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="diag-rdu-title">
        Architecture diagram: DSpace API feeds GitHub Actions running Python, Playwright, and DeepSeek LLM audits, outputting statuses to Google Sheets.
      </title>
      <defs>
        <marker id="arr-rdu" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={STROKE_LINE} />
        </marker>
        <marker id="arr-rdu-amb" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={ACCENT} />
        </marker>
      </defs>

      {/* Top row: DSpace -> GitHub Actions -> Google Sheets */}
      <rect x="14" y="24" width="114" height="58" rx="6" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="71" y="49" textAnchor="middle" fill={TEXT_MAIN} fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        DSpace API
      </text>
      <text x="71" y="66" textAnchor="middle" fill={TEXT_SUB} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        RDU · PDFs + Meta
      </text>

      <line x1="128" y1="53" x2="162" y2="53" stroke={STROKE_LINE} strokeWidth="1.4" markerEnd="url(#arr-rdu)" />

      <rect x="166" y="18" width="136" height="70" rx="6" fill={FILL_ACCENT} stroke={ACCENT} strokeWidth="1.2" />
      <text x="234" y="42" textAnchor="middle" fill={ACCENT} fontSize="9" fontFamily="JetBrains Mono, monospace">
        CRON / ON-DEMAND
      </text>
      <text x="234" y="59" textAnchor="middle" fill={TEXT_MAIN} fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        GitHub Actions
      </text>
      <text x="234" y="75" textAnchor="middle" fill={TEXT_SUB} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Python + Playwright
      </text>

      <line x1="302" y1="53" x2="334" y2="53" stroke={ACCENT} strokeWidth="1.4" markerEnd="url(#arr-rdu-amb)" />

      <rect x="338" y="24" width="108" height="58" rx="6" fill={FILL_LIVE} stroke={LIVE} strokeWidth="1.1" />
      <text x="392" y="49" textAnchor="middle" fill={TEXT_MAIN} fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Google Sheets
      </text>
      <text x="392" y="66" textAnchor="middle" fill={LIVE} fontSize="9" fontFamily="JetBrains Mono, monospace">
        Audit Queue Log
      </text>

      {/* Connector down from GitHub Actions to 3 audit modules */}
      <line x1="234" y1="88" x2="234" y2="112" stroke={STROKE_LINE} strokeWidth="1.3" />
      <line x1="88" y1="112" x2="380" y2="112" stroke={STROKE_LINE} strokeWidth="1.3" />
      <line x1="88" y1="112" x2="88" y2="132" stroke={STROKE_LINE} strokeWidth="1.3" markerEnd="url(#arr-rdu)" />
      <line x1="234" y1="112" x2="234" y2="132" stroke={STROKE_LINE} strokeWidth="1.3" markerEnd="url(#arr-rdu)" />
      <line x1="380" y1="112" x2="380" y2="132" stroke={STROKE_LINE} strokeWidth="1.3" markerEnd="url(#arr-rdu)" />

      {/* Audit Check Boxes */}
      <rect x="20" y="136" width="136" height="52" rx="6" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="88" y="159" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        DeepSeek LLM
      </text>
      <text x="88" y="174" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        Affiliations &amp; Scope
      </text>

      <rect x="166" y="136" width="136" height="52" rx="6" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="234" y="159" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Author Cross-Check
      </text>
      <text x="234" y="174" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        PDF Text vs Meta
      </text>

      <rect x="312" y="136" width="136" height="52" rx="6" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="380" y="159" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        File Integrity QA
      </text>
      <text x="380" y="174" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        Broken / Empty PDFs
      </text>

      <text x="230" y="209" textAnchor="middle" fill={TEXT_SUB} fontSize="9" fontFamily="JetBrains Mono, monospace">
        ~300 PDFs audited (6 mos) · 100% active queue · Secrets in Actions
      </text>
    </svg>
  );
}

function ArrabbiataDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 460 220"
      role="img"
      aria-labelledby="diag-arr-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="diag-arr-title">
        Architecture diagram: Orders from carta.arrabbiata.com.ar route simultaneously to WhatsApp and Pizzalog Orders Panel; editor.arrabbiata.com.ar automatically syncs new products to Pizzalog.
      </title>
      <defs>
        <marker id="arr-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={STROKE_LINE} />
        </marker>
        <marker id="arr-arr-live" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={LIVE} />
        </marker>
        <marker id="arr-arr-amb" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={ACCENT} />
        </marker>
      </defs>

      {/* Live Storefront Order Flow */}
      <rect x="14" y="24" width="152" height="62" rx="6" fill={FILL_LIVE} stroke={LIVE} strokeWidth="1.15" />
      <text x="90" y="45" textAnchor="middle" fill={LIVE} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        LIVE PRODUCTION
      </text>
      <text x="90" y="61" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.8" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        carta.arrabbiata.com.ar
      </text>
      <text x="90" y="76" textAnchor="middle" fill={TEXT_SUB} fontSize="9" fontFamily="JetBrains Mono, monospace">
        Customer Checkout
      </text>

      {/* Dual path arrows */}
      <path d="M166 44 L232 44 L272 44" fill="none" stroke={LIVE} strokeWidth="1.4" markerEnd="url(#arr-arr-live)" />
      <path d="M166 68 L224 68 L224 128 L272 128" fill="none" stroke={ACCENT} strokeWidth="1.4" markerEnd="url(#arr-arr-amb)" />
      <text x="219" y="37" textAnchor="middle" fill={TEXT_SUB} fontSize="8.2" fontFamily="JetBrains Mono, monospace">
        Order Msg
      </text>
      <text x="219" y="102" textAnchor="end" fill={ACCENT} fontSize="8.2" fontFamily="JetBrains Mono, monospace">
        Webhook
      </text>

      {/* WhatsApp Target */}
      <rect x="276" y="18" width="168" height="52" rx="6" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="360" y="41" textAnchor="middle" fill={TEXT_MAIN} fontSize="11.2" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        WhatsApp Checkout
      </text>
      <text x="360" y="57" textAnchor="middle" fill={TEXT_SUB} fontSize="9" fontFamily="JetBrains Mono, monospace">
        Direct Customer Confirm
      </text>

      {/* Catalog Editor Flow */}
      <rect x="14" y="124" width="152" height="58" rx="6" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="90" y="147" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        editor.arrabbiata.com.ar
      </text>
      <text x="90" y="164" textAnchor="middle" fill={TEXT_SUB} fontSize="9" fontFamily="JetBrains Mono, monospace">
        Add / Update Products
      </text>

      <line x1="166" y1="154" x2="272" y2="154" stroke={STROKE_LINE} strokeWidth="1.4" markerEnd="url(#arr-arr)" />
      <text x="219" y="169" textAnchor="middle" fill={TEXT_SUB} fontSize="8.2" fontFamily="JetBrains Mono, monospace">
        Product Sync
      </text>

      {/* Pizzalog Panel Target */}
      <rect x="276" y="106" width="168" height="76" rx="6" fill={FILL_ACCENT} stroke={ACCENT} strokeWidth="1.2" />
      <text x="360" y="131" textAnchor="middle" fill={ACCENT} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        SAAS BACKEND
      </text>
      <text x="360" y="149" textAnchor="middle" fill={TEXT_MAIN} fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Pizzalog Panel
      </text>
      <text x="360" y="166" textAnchor="middle" fill={TEXT_SUB} fontSize="9" fontFamily="JetBrains Mono, monospace">
        Orders + Catalog + Metrics
      </text>

      <text x="230" y="209" textAnchor="middle" fill={TEXT_SUB} fontSize="9" fontFamily="JetBrains Mono, monospace">
        Dual-path order intake · Zero manual duplicate product entry
      </text>
    </svg>
  );
}

function PizzalogSaasDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 460 220"
      role="img"
      aria-labelledby="diag-plog-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="diag-plog-title">
        Architecture diagram: React and Capacitor apps share a TypeScript domain package with offline Outbox queueing, connected to a PHP 8.1+ REST API and MySQL database with 42 migrations.
      </title>
      <defs>
        <marker id="arr-plog" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={STROKE_LINE} />
        </marker>
      </defs>

      {/* Top row apps */}
      <rect x="14" y="18" width="98" height="44" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="63" y="38" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        apps/panel
      </text>
      <text x="63" y="52" textAnchor="middle" fill={TEXT_SUB} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Admin &amp; KDS
      </text>

      <rect x="122" y="18" width="110" height="44" rx="5" fill="rgba(96,165,250,0.1)" stroke={BLUE} strokeWidth="1.15" />
      <text x="177" y="38" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        apps/pos
      </text>
      <text x="177" y="52" textAnchor="middle" fill={BLUE} fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        Capacitor + ESC/POS
      </text>

      <rect x="242" y="18" width="98" height="44" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="291" y="38" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        apps/carta
      </text>
      <text x="291" y="52" textAnchor="middle" fill={TEXT_SUB} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        QR &amp; Menu
      </text>

      <rect x="350" y="18" width="96" height="44" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="398" y="38" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        apps/tools
      </text>
      <text x="398" y="52" textAnchor="middle" fill={TEXT_SUB} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Cost &amp; SaaS
      </text>

      {/* Lines to shared package */}
      <line x1="63" y1="62" x2="63" y2="82" stroke={STROKE_LINE} strokeWidth="1.2" />
      <line x1="177" y1="62" x2="177" y2="82" stroke={STROKE_LINE} strokeWidth="1.2" />
      <line x1="291" y1="62" x2="291" y2="82" stroke={STROKE_LINE} strokeWidth="1.2" />
      <line x1="398" y1="62" x2="398" y2="82" stroke={STROKE_LINE} strokeWidth="1.2" />
      <line x1="63" y1="82" x2="398" y2="82" stroke={STROKE_LINE} strokeWidth="1.2" />
      <line x1="230" y1="82" x2="230" y2="95" stroke={STROKE_LINE} strokeWidth="1.2" markerEnd="url(#arr-plog)" />

      {/* Shared Package */}
      <rect x="52" y="99" width="356" height="36" rx="5" fill={FILL_ACCENT} stroke={ACCENT} strokeWidth="1.15" />
      <text x="230" y="121" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.3" fontWeight="500" fontFamily="JetBrains Mono, monospace">
        packages/shared · api · auth · Outbox (client_uuid / Dexie)
      </text>

      <line x1="230" y1="135" x2="230" y2="152" stroke={STROKE_LINE} strokeWidth="1.3" markerEnd="url(#arr-plog)" />

      {/* Backend & Data */}
      <rect x="28" y="156" width="186" height="40" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="121" y="174" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        PHP 8.1+ REST API
      </text>
      <text x="121" y="188" textAnchor="middle" fill={TEXT_SUB} fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        JWT · Multi-tenant · DeepSeek
      </text>

      <line x1="214" y1="176" x2="244" y2="176" stroke={STROKE_LINE} strokeWidth="1.3" markerEnd="url(#arr-plog)" />

      <rect x="248" y="156" width="184" height="40" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="340" y="174" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        MySQL · 42 Migrations
      </text>
      <text x="340" y="188" textAnchor="middle" fill={TEXT_SUB} fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        Loyverse ETL (2022–2026)
      </text>

      <text x="230" y="213" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        Offline-first POS sync · Salon/bar tabs · Driver WhatsApp routes
      </text>
    </svg>
  );
}

function CostBillingDiagram() {
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 460 220"
      role="img"
      aria-labelledby="diag-cost-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="diag-cost-title">
        Architecture diagram: Isolated cost-engine and price-list TypeScript packages alongside dual-gateway Paddle and Mercado Pago atomic webhooks with daily CLI reconciliation.
      </title>
      <defs>
        <marker id="arr-cost" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={STROKE_LINE} />
        </marker>
        <marker id="arr-cost-amb" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill={ACCENT} />
        </marker>
      </defs>

      {/* Left lane: Unit Economics */}
      <text x="108" y="20" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        UNIT ECONOMICS ENGINE
      </text>
      <rect x="14" y="30" width="188" height="44" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="108" y="50" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.4" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        cost-engine + fixtures
      </text>
      <text x="108" y="64" textAnchor="middle" fill={TEXT_SUB} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Dough Profiles · Validity Dates
      </text>

      <line x1="108" y1="74" x2="108" y2="100" stroke={STROKE_LINE} strokeWidth="1.3" markerEnd="url(#arr-cost)" />

      <rect x="14" y="104" width="188" height="46" rx="5" fill={FILL_ACCENT} stroke={ACCENT} strokeWidth="1.15" />
      <text x="108" y="125" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Dynamic Price &amp; Margins
      </text>
      <text x="108" y="140" textAnchor="middle" fill={ACCENT} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        packages/price-list
      </text>

      {/* Divider */}
      <line x1="220" y1="16" x2="220" y2="190" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 4" />

      {/* Right lane: Dual Gateway Billing */}
      <text x="339" y="20" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        DUAL-GATEWAY BILLING
      </text>
      <rect x="236" y="30" width="98" height="44" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="285" y="50" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Paddle
      </text>
      <text x="285" y="64" textAnchor="middle" fill={TEXT_SUB} fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        Global SaaS
      </text>

      <rect x="346" y="30" width="98" height="44" rx="5" fill={FILL_NODE} stroke={STROKE_BOX} />
      <text x="395" y="50" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.2" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Mercado Pago
      </text>
      <text x="395" y="64" textAnchor="middle" fill={TEXT_SUB} fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        LATAM Billing
      </text>

      <line x1="285" y1="74" x2="285" y2="88" stroke={ACCENT} strokeWidth="1.2" />
      <line x1="395" y1="74" x2="395" y2="88" stroke={ACCENT} strokeWidth="1.2" />
      <line x1="285" y1="88" x2="395" y2="88" stroke={ACCENT} strokeWidth="1.2" />
      <line x1="340" y1="88" x2="340" y2="100" stroke={ACCENT} strokeWidth="1.2" markerEnd="url(#arr-cost-amb)" />

      <rect x="236" y="104" width="208" height="40" rx="5" fill={FILL_ACCENT} stroke={ACCENT} strokeWidth="1.15" />
      <text x="340" y="122" textAnchor="middle" fill={TEXT_MAIN} fontSize="10.2" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Atomic Webhook Events
      </text>
      <text x="340" y="136" textAnchor="middle" fill={ACCENT} fontSize="8.2" fontFamily="JetBrains Mono, monospace">
        staging / prod parity · mig_037
      </text>

      <line x1="340" y1="144" x2="340" y2="156" stroke={STROKE_LINE} strokeWidth="1.2" markerEnd="url(#arr-cost)" />

      <rect x="236" y="160" width="208" height="32" rx="5" fill={FILL_LIVE} stroke={LIVE} strokeWidth="1" />
      <text x="340" y="180" textAnchor="middle" fill={TEXT_MAIN} fontSize="9.6" fontFamily="JetBrains Mono, monospace">
        Daily CLI Reconcile Cron
      </text>

      <text x="230" y="213" textAnchor="middle" fill={TEXT_SUB} fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        Zero HTTP runtime DDL · Env-scoped secrets · Idempotent webhooks
      </text>
    </svg>
  );
}

export function ArchitectureDiagram({ diagramId, caption }: ArchitectureDiagramProps) {
  return (
    <figure className="diagram-figure">
      <div className="diagram-frame">
        {diagramId === 'rdu-ai-pipeline' && <RduDiagram />}
        {diagramId === 'arrabbiata-direct-ordering' && <ArrabbiataDiagram />}
        {diagramId === 'pizzalog-saas' && <PizzalogSaasDiagram />}
        {diagramId === 'pizzalog-cost-billing' && <CostBillingDiagram />}
      </div>
      <figcaption className="diagram-caption">{caption}</figcaption>
    </figure>
  );
}
