/* Custom SVG illustrations for each integration. Black panels, gray structure, one blue accent.
   Signal dots travel along the routes with SMIL animateMotion; the dashed route lines use the `.flow` class. */

const BLUE = "#3b82f6";
const EDGE = "#404040";
const TEXT = "#f5f5f5";
const MUTED = "#737373";
const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const SANS = "var(--font-poppins), ui-sans-serif, system-ui, sans-serif";

function Node({
  x,
  y,
  w = 84,
  h = 50,
  title,
  sub,
  accent = false,
  dashed = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  sub?: string;
  accent?: boolean;
  dashed?: boolean;
}) {
  const cx = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill="#0a0a0a"
        stroke={accent ? BLUE : EDGE}
        strokeWidth={accent ? 1.4 : 1}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      <text x={cx} y={sub ? y + h / 2 - 2 : y + h / 2 + 4} textAnchor="middle" fill={TEXT} fontSize={11.5} fontWeight={600} style={{ fontFamily: SANS }}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={y + h / 2 + 11} textAnchor="middle" fill={MUTED} fontSize={8} style={{ fontFamily: MONO }}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** A route line plus a signal dot that travels along it. */
function Route({ id, d, dur, begin = "0s", reverse = false }: { id: string; d: string; dur: string; begin?: string; reverse?: boolean }) {
  return (
    <g>
      <path id={id} d={d} fill="none" stroke={EDGE} strokeWidth={1.2} className="flow" />
      <circle r={3} fill={reverse ? "#93c5fd" : BLUE} style={{ filter: `drop-shadow(0 0 4px ${BLUE})` }}>
        <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
          <mpath href={`#${id}`} />
        </animateMotion>
      </circle>
    </g>
  );
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: React.ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={MUTED} fontSize={8} style={{ fontFamily: MONO }}>
      {children}
    </text>
  );
}

/* ---------- Razorpay: checkout → your API → Razorpay → webhook back ---------- */
export function RazorpayArt({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" role="img" aria-label="Razorpay payment flow: checkout sends the order to the API, which creates it at Razorpay; Razorpay sends a signed webhook back">
      <Node x={10} y={52} title="Checkout" sub="browser" />
      <Node x={122} y={52} title="Your API" sub="Node.js" />
      <Node x={234} y={52} title="Razorpay" sub="gateway" accent />

      <Route id={`${uid}-a`} d="M94 77 H122" dur="1.6s" />
      <Route id={`${uid}-b`} d="M206 77 H234" dur="1.6s" begin="0.8s" />
      <Route id={`${uid}-c`} d="M274 102 C264 138 170 138 160 102" dur="2.4s" begin="1.2s" reverse />

      <Label x={108} y={44}>1 order</Label>
      <Label x={220} y={44}>2 pay</Label>
      <Label x={216} y={147}>3 webhook</Label>

      {/* signature check badge on the API */}
      <rect x={130} y={22} width={60} height={16} rx={8} fill="#0a0a0a" stroke={BLUE} strokeWidth={1} />
      <text x={160} y={33} textAnchor="middle" fill="#93c5fd" fontSize={7.5} style={{ fontFamily: MONO }}>
        signature ✓
      </text>
    </svg>
  );
}

/* ---------- REST API: client ↔ API ↔ database ---------- */
export function ApiArt({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" role="img" aria-label="REST API: a client request reaches the API, which queries the database and returns JSON">
      <Node x={10} y={52} title="Client" sub="front end" />
      <Node x={118} y={52} title="REST API" sub="JWT auth" accent />
      <Node x={226} y={52} title="Database" sub="SQL / NoSQL" />

      <Route id={`${uid}-req`} d="M94 70 H118" dur="1.4s" />
      <Route id={`${uid}-res`} d="M118 84 H94" dur="1.4s" begin="0.7s" reverse />
      <Route id={`${uid}-db`} d="M202 70 H226" dur="1.6s" begin="0.3s" />
      <Route id={`${uid}-rows`} d="M226 84 H202" dur="1.6s" begin="1.1s" reverse />

      <Label x={106} y={42}>request</Label>
      <Label x={106} y={122}>200 · json</Label>
      <Label x={214} y={42}>query</Label>
      <Label x={214} y={122}>rows</Label>

      <text x={160} y={142} textAnchor="middle" fill={MUTED} fontSize={8} style={{ fontFamily: MONO }}>
        {"{ auth · validate · respond }"}
      </text>
    </svg>
  );
}

/* ---------- EC2: users → Nginx + SSL → app server stack ---------- */
export function Ec2Art({ uid }: { uid: string }) {
  const rows = [38, 62, 86];
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" role="img" aria-label="EC2: users reach an Nginx reverse proxy with SSL in front of Linux server instances">
      {/* users globe */}
      <circle cx={36} cy={70} r={19} fill="#0a0a0a" stroke={EDGE} />
      <ellipse cx={36} cy={70} rx={8} ry={19} fill="none" stroke={EDGE} />
      <line x1={17} y1={70} x2={55} y2={70} stroke={EDGE} />
      <Label x={36} y={106}>users</Label>

      <Route id={`${uid}-in`} d="M56 70 H104" dur="1.8s" />

      {/* server stack */}
      <Label x={160} y={30}>EC2 instance</Label>
      {rows.map((y, i) => (
        <g key={y}>
          <rect x={104} y={y} width={112} height={20} rx={5} fill="#0a0a0a" stroke={EDGE} />
          <line x1={116} y1={y + 10} x2={176} y2={y + 10} stroke={EDGE} strokeDasharray="2 3" />
          <circle cx={200} cy={y + 10} r={2.5} fill={BLUE}>
            <animate attributeName="opacity" values="1;0.2;1" dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      <Label x={160} y={130}>Elastic IP · security groups</Label>

      <Route id={`${uid}-out`} d="M216 70 H242" dur="1.2s" begin="0.6s" />

      {/* Nginx pill */}
      <rect x={242} y={57} width={70} height={26} rx={13} fill="#0a0a0a" stroke={BLUE} strokeWidth={1.2} />
      <text x={277} y={73} textAnchor="middle" fill={TEXT} fontSize={8.5} style={{ fontFamily: MONO }}>
        Nginx · SSL
      </text>
    </svg>
  );
}

/* ---------- RDS: primary database with automated snapshots ---------- */
export function RdsArt({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" role="img" aria-label="RDS: a primary relational database in a private subnet with automated backups">
      <Label x={100} y={22}>private subnet</Label>

      {/* primary cylinder */}
      <path d="M56 48 V104 A44 12 0 0 0 144 104 V48" fill="#0a0a0a" stroke={EDGE} />
      <ellipse cx={100} cy={48} rx={44} ry={12} fill="#0a0a0a" stroke={BLUE} strokeWidth={1.2} />
      {[70, 86].map((y, i) => (
        <g key={y}>
          <rect x={70} y={y} width={60} height={6} rx={3} fill="#262626" />
          <rect x={70} y={y} width={34 + i * 10} height={6} rx={3} fill={BLUE} opacity={0.75} />
        </g>
      ))}
      <Label x={100} y={126}>primary</Label>

      {/* backups cylinder */}
      <path d="M216 62 V110 A32 9 0 0 0 280 110 V62" fill="#0a0a0a" stroke={EDGE} />
      <ellipse cx={248} cy={62} rx={32} ry={9} fill="#0a0a0a" stroke={EDGE} />
      <line x1={226} y1={84} x2={270} y2={84} stroke={EDGE} strokeDasharray="2 3" />
      <Label x={248} y={130}>backups</Label>

      <Route id={`${uid}-snap`} d="M144 80 C180 80 186 72 216 72" dur="2.2s" />
      <Label x={180} y={62}>snapshots</Label>
    </svg>
  );
}

/* ---------- ElastiCache: read from cache first, fall back to the database ---------- */
export function ElastiCacheArt({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" role="img" aria-label="ElastiCache: the app reads from the Redis cache first, and misses go to the database">
      <Node x={10} y={52} title="App" sub="requests" />
      <Node x={118} y={50} title="ElastiCache" sub="Redis · TTL" accent h={54} />
      <Node x={226} y={52} title="RDS" sub="primary DB" />

      <Route id={`${uid}-read`} d="M94 70 H118" dur="1s" />
      <Route id={`${uid}-hit`} d="M118 84 H94" dur="1s" begin="0.5s" reverse />
      <Route id={`${uid}-miss`} d="M202 70 H226" dur="1.5s" begin="0.2s" />

      <Label x={106} y={42}>read</Label>
      <Label x={106} y={122}>hit</Label>
      <Label x={214} y={42}>miss</Label>
    </svg>
  );
}

/* ---------- Architecture: how the pieces connect in production ---------- */
export function ArchitectureArt() {
  return (
    <svg viewBox="0 0 720 230" className="h-full w-full" role="img" aria-label="Production architecture: browser, Nginx with SSL on EC2, the API, Razorpay as an external service, and ElastiCache and RDS behind the API">
      <text x={10} y={18} fill={MUTED} fontSize={9} style={{ fontFamily: MONO }}>
        AWS · EC2 · RDS · ElastiCache
      </text>

      <Node x={10} y={34} w={140} h={58} title="Browser" sub="React UI" />
      <Node x={190} y={34} w={140} h={58} title="Nginx + SSL" sub="EC2 · reverse proxy" />
      <Node x={370} y={34} w={140} h={58} title="API" sub="Express / Spring" accent />
      <Node x={550} y={34} w={140} h={58} title="Razorpay" sub="payments · webhooks" dashed />

      <Node x={280} y={152} w={140} h={58} title="ElastiCache" sub="Redis cache" />
      <Node x={470} y={152} w={140} h={58} title="RDS" sub="SQL database" />

      <Route id="arch-1" d="M150 63 H190" dur="2s" />
      <Route id="arch-2" d="M330 63 H370" dur="2s" begin="0.6s" />
      <Route id="arch-3" d="M510 63 H550" dur="2.4s" begin="0.3s" />
      <Route id="arch-4" d="M410 92 V121 H350 V152" dur="2.4s" begin="0.2s" />
      <Route id="arch-5" d="M470 92 V121 H540 V152" dur="2.4s" begin="1s" />

      <Label x={170} y={26}>HTTPS</Label>
      <Label x={350} y={26}>proxy</Label>
      <Label x={530} y={24}>order · verify</Label>
      <Label x={380} y={134}>cache</Label>
      <Label x={505} y={134}>queries</Label>
    </svg>
  );
}
