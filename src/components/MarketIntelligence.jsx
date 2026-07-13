import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import IntakeLayout, { useIntake } from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'

/* ---------- demo data (hardcoded for the prototype) ---------- */
const PRICE_DATA = [
  { m: 'Jan', v: 12.4 },
  { m: 'Feb', v: 12.15 },
  { m: 'Mar', v: 11.92 },
  { m: 'Apr', v: 11.66 },
  { m: 'May', v: 11.4 },
  { m: 'Jun', v: 11.2 },
  { m: 'Jul', v: 11.16 },
  { m: 'Aug', v: 11.2 },
  { m: 'Sep', v: 11.12 },
  { m: 'Oct', v: 11.17 },
  { m: 'Nov', v: 11.14 },
]

const COST = [
  { name: 'Raw Materials', value: 42, color: '#3d00ce' },
  { name: 'Manufacturing', value: 28, color: '#682af9' },
  { name: 'Logistics', value: 18, color: '#8655fa' },
  { name: 'Other', value: 12, color: '#c2aafc' },
]

const INSIGHTS = [
  {
    title: 'Market Position',
    body: 'PowerForge holds a 23% share in the industrial generator segment.',
  },
  {
    title: 'Pricing Trend',
    body: 'Steel and copper inputs are down 8% year over year, while quoted market prices remain sticky.',
  },
  {
    title: 'Supplier Health',
    body: 'Revenue growth and backlog remain healthy, which limits distress leverage but supports commitments.',
  },
]

/* ---------- icons ---------- */
const ArrowDownIcon = ({ s = 12 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14m0 0 6-6m-6 6-6-6" />
  </svg>
)
const ArrowRightIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m0 0-6-6m6 6-6 6" />
  </svg>
)

/* ---------- small pieces ---------- */
function SectionLabel({ children }) {
  return (
    <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-neutral-400">
      {children}
    </span>
  )
}

/* Horizontal stat band — left blurb, right three figures. */
function StatBand() {
  const stats = [
    { label: 'Total Value', value: '$13.9M', tone: 'text-neutral-900' },
    { label: 'Savings Opp.', value: '$280K', tone: 'text-success-600' },
    { label: 'Annual Spend', value: '$13.9M', tone: 'text-orange-600' },
  ]
  return (
    <div className="flex flex-wrap items-center justify-between gap-6">
      <div className="min-w-[220px]">
        <div className="text-[15px] font-semibold text-neutral-900">
          Estimated Lifetime Contract Value
        </div>
        <p className="mt-1 text-[13px] text-neutral-400">
          Based on 3-year projected spend at current volume.
        </p>
      </div>
      <div className="flex flex-wrap items-start gap-10">
        {stats.map((s) => (
          <div key={s.label} className="text-right">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400">
              {s.label}
            </div>
            <div className={'mt-1 text-[22px] font-semibold ' + s.tone}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* Market-insight row — dot + bold title + gray body. */
function InsightItem({ title, body }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
        <span className="text-[14px] font-semibold text-neutral-900">{title}</span>
      </div>
      <p className="mt-1.5 pl-3.5 text-[13px] leading-relaxed text-neutral-400">{body}</p>
    </div>
  )
}

/* Right-hand supplier summary card. */
function SupplierInfoCard() {
  const { revealReadiness } = useIntake()
  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <SectionLabel>Supplier Info</SectionLabel>
        <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-[12px] font-medium text-white">
          Primary
        </span>
      </div>
      <div className="mt-4 text-[16px] font-semibold text-neutral-900">
        PowerForge Industries LLC
      </div>

      <div className="mt-4 border-t border-neutral-100 pt-4">
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-neutral-500">Annual Spend</span>
          <span className="font-medium text-neutral-900">$13.9M</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[13px]">
          <span className="text-neutral-500">On-time Delivery</span>
          <span className="font-medium text-success-600">94%</span>
        </div>
      </div>

      <button
        type="button"
        onClick={revealReadiness}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800"
      >
        View Knowledge Readiness
        <ArrowRightIcon />
      </button>
    </div>
  )
}

/* ---------- charts ---------- */
function PriceTrendChart() {
  return (
    <div className="mt-4 h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={PRICE_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4a00f8" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#4a00f8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#f1f5f9" />
          <XAxis
            dataKey="m"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            dy={8}
          />
          <YAxis
            domain={[11, 12.5]}
            ticks={[11, 11.5, 12, 12.5]}
            tickLine={false}
            axisLine={false}
            width={52}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            tickFormatter={(v) => `$${v.toFixed(1)}k`}
          />
          <Tooltip
            cursor={{ stroke: '#e3e8f0' }}
            contentStyle={{
              borderRadius: 12,
              border: '1px solid #e3e8f0',
              fontSize: 12,
              boxShadow: '0 4px 16px -2px rgba(17,22,42,0.12)',
            }}
            formatter={(v) => [`$${Number(v).toFixed(2)}k`, 'Unit price']}
          />
          <Area
            type="monotone"
            dataKey="v"
            stroke="#4a00f8"
            strokeWidth={2}
            fill="url(#priceFill)"
            dot={false}
            activeDot={{ r: 4, fill: '#4a00f8' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function CostDonut() {
  return (
    <div className="flex items-center gap-6">
      <div className="relative h-[150px] w-[150px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={COST}
              dataKey="value"
              nameKey="name"
              innerRadius={52}
              outerRadius={72}
              startAngle={90}
              endAngle={-270}
              paddingAngle={2}
              stroke="none"
            >
              {COST.map((c) => (
                <Cell key={c.name} fill={c.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-[20px] font-semibold text-neutral-900">42%</span>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {COST.map((c) => (
          <div key={c.name} className="flex items-center gap-2 text-[13px]">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: c.color }} />
            <span className="w-[92px] text-neutral-600">{c.name}</span>
            <span className="font-medium text-neutral-900">{c.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- screen ---------- */
export default function MarketIntelligence({ onNavigate = () => {} }) {
  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="Ask about the strategy…">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[28px] tracking-[0.25px]">
          <span className="font-semibold text-neutral-900">Heavy Duty Generators</span>{' '}
          <span className="font-normal text-neutral-400">- Procurement Strategy</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-neutral-900 px-3 py-1 text-[12px] font-medium text-white">
            PowerForge Industries
          </span>
          <span className="rounded-full bg-success-100 px-3 py-1 text-[12px] font-medium text-success-700">
            Contract Value: $13.9M
          </span>
        </div>
      </div>

      {/* CARD 1 — price trend */}
      <div className="mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <SectionLabel>Price Trend</SectionLabel>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[14px] text-neutral-500">12-month avg. unit price</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-success-100 px-2.5 py-1 text-[12px] font-medium text-success-700">
            <ArrowDownIcon />8% YoY
          </span>
        </div>
        <PriceTrendChart />
      </div>

      {/* CARD 2 — lifetime value strip */}
      <div className="mt-4 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <StatBand />
      </div>

      {/* CARD 3 — cost structure / insights / supplier */}
      <div className="mt-4 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* col 1 */}
          <div>
            <SectionLabel>Cost Structure</SectionLabel>
            <div className="mt-4">
              <CostDonut />
            </div>
          </div>

          {/* col 2 */}
          <div>
            <SectionLabel>Market Insights</SectionLabel>
            <div className="mt-4 flex flex-col gap-4">
              {INSIGHTS.map((i) => (
                <InsightItem key={i.title} {...i} />
              ))}
            </div>
          </div>

          {/* col 3 */}
          <SupplierInfoCard />
        </div>

        {/* footer actions */}
        <IntakeFooter
          backLabel="Go Back"
          backAction={() => onNavigate('diagnostic')}
          primaryLabel="Continue"
          primaryAction={() => onNavigate('approach')}
        />
      </div>
    </IntakeLayout>
  )
}
