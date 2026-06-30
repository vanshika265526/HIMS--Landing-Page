import {
  LayoutDashboard,
  BarChart3,
  ChevronRight,
  RefreshCw,
  Plus,
  Check,
  X,
  Users,
  BedDouble,
  FlaskConical,
  IndianRupee,
  ChevronDown,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react'

const sidebarOverview = [
  { label: 'Dashboard', active: true },
  { label: 'Analytics', active: false },
]

const sidebarModules = [
  'OPD',
  'IPD',
  'IPD Setup',
  'IPD Finance',
  'OT Setup',
  'Lab',
  'Pharmacy',
  'Finance',
]

const moduleHealth = [
  { name: 'OPD', active: true },
  { name: 'IPD', active: true },
  { name: 'Lab', active: true },
  { name: 'Pharmacy', active: true },
  { name: 'Finance', active: true },
  { name: 'HR', active: true },
  { name: 'Insurance', active: false },
  { name: 'Portal', active: false },
]

const kpiCards = [
  {
    label: 'Patients Today',
    value: '0',
    sub: 'Total: 7',
    dot: 'bg-rose-400',
    glow: 'from-rose-100/80',
    icon: Users,
  },
  {
    label: 'IPD Admissions',
    value: '2',
    sub: '8% Bed Occupancy',
    dot: 'bg-violet-400',
    glow: 'from-violet-100/80',
    icon: BedDouble,
  },
  {
    label: 'Lab Queue',
    value: '0',
    sub: '0 done today',
    dot: 'bg-emerald-400',
    glow: 'from-emerald-100/80',
    icon: FlaskConical,
  },
  {
    label: 'Revenue',
    value: '₹0.0K',
    sub: 'Collected',
    dot: 'bg-emerald-400',
    glow: 'from-blue-100/80',
    icon: IndianRupee,
  },
]

/** SVG donut chart for bed occupancy */
function DonutChart({ occupied = 8, size = 72 }) {
  const r = (size - 8) / 2
  const cx = size / 2
  const cy = size / 2
  const circ = 2 * Math.PI * r
  const occupiedLen = (occupied / 100) * circ

  return (
    <svg width={size} height={size} className="shrink-0">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth={8} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#6366f1"
        strokeWidth={8}
        strokeDasharray={`${occupiedLen} ${circ - occupiedLen}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
      />
      <text x={cx} y={cy - 4} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {occupied}%
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" className="fill-slate-400 text-[7px] font-medium">
        OCCUPIED
      </text>
    </svg>
  )
}

/**
 * Axten-style Admin Dashboard mockup for Avani HIMS.
 * Used in Hero (with browser chrome) and Dashboard Preview section.
 */
export default function AdminDashboardMockup({
  showBrowserChrome = false,
  className = '',
}) {
  const activeCount = moduleHealth.filter((m) => m.active).length

  return (
    <div className={`bg-[#f4f6f9] overflow-hidden ${className}`}>
      {/* Browser chrome — hero only */}
      {showBrowserChrome && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-white border-b border-slate-200/80">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 max-w-xs mx-auto">
            <div className="h-5 bg-slate-50 rounded border border-slate-200 flex items-center justify-center">
              <span className="text-[10px] text-slate-400">app.avani-hims.in/admin/dashboard</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex min-h-[420px] md:min-h-[480px]">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-[168px] lg:w-[190px] shrink-0 bg-white border-r border-slate-200/80">
          {/* Brand */}
          <div className="px-4 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">A</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 leading-none">Avani HIMS</p>
                <p className="text-[9px] text-slate-400 mt-0.5 tracking-wide">ADMIN PANEL</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 py-3 overflow-y-auto">
            <p className="px-4 mb-1.5 text-[9px] font-semibold text-slate-400 tracking-wider">OVERVIEW</p>
            {sidebarOverview.map((item) => (
              <div
                key={item.label}
                className={`relative mx-2 mb-0.5 flex items-center gap-2 px-3 py-2 rounded-lg text-[11px] font-medium cursor-default ${
                  item.active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-blue-600" />
                )}
                {item.label === 'Dashboard' ? (
                  <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                )}
                {item.label}
              </div>
            ))}

            <p className="px-4 mt-3 mb-1.5 text-[9px] font-semibold text-slate-400 tracking-wider">MODULES</p>
            {sidebarModules.map((mod) => (
              <div
                key={mod}
                className="mx-2 mb-0.5 flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] text-slate-600 hover:bg-slate-50 cursor-default"
              >
                <span>{mod}</span>
                <ChevronDown className="w-3 h-3 text-slate-300" />
              </div>
            ))}

            <p className="px-4 mt-3 mb-1.5 text-[9px] font-semibold text-slate-400 tracking-wider">
              PORTAL ACCESS
            </p>
            <div className="mx-2 flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] text-slate-600">
              <span>Patient Portal</span>
              <ChevronDown className="w-3 h-3 text-slate-300" />
            </div>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 flex flex-col">
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-200/80">
            <div className="flex items-center gap-1 text-[10px] text-slate-400">
              <span>Admin</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-600 font-medium">Dashboard</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-[9px] font-bold text-white">
                SA
              </div>
              <div className="hidden sm:block">
                <p className="text-[10px] font-semibold text-slate-800 leading-none">Super Admin</p>
                <p className="text-[9px] text-slate-400">Administrator</p>
              </div>
            </div>
          </div>

          {/* Dashboard body */}
          <div className="flex-1 p-4 overflow-hidden">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-slate-900">Dashboard</h2>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Tuesday, 30 June 2026 · 02:27 pm
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800"
                >
                  <Plus className="w-3 h-3" />
                  Add Doctor
                </button>
                <button
                  type="button"
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-white"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Module Health */}
            <div className="mb-4 p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-700 tracking-wide">MODULE HEALTH</span>
                  <span className="px-2 py-0.5 text-[9px] font-semibold text-emerald-700 bg-emerald-50 rounded-full border border-emerald-100">
                    {activeCount}/{moduleHealth.length} Active
                  </span>
                </div>
                <button type="button" className="text-[9px] font-medium text-indigo-600 hover:text-indigo-700">
                  Manage →
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {moduleHealth.map((mod) => (
                  <div
                    key={mod.name}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-medium border ${
                      mod.active
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                        : 'bg-slate-50 text-slate-400 border-slate-100'
                    }`}
                  >
                    {mod.active ? (
                      <Check className="w-2.5 h-2.5" />
                    ) : (
                      <X className="w-2.5 h-2.5" />
                    )}
                    {mod.name}
                  </div>
                ))}
              </div>
            </div>

            {/* KPI cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              {kpiCards.map((card) => (
                <div
                  key={card.label}
                  className="relative p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden"
                >
                  <div
                    className={`absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br ${card.glow} to-transparent opacity-70`}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-[10px] font-medium text-slate-500">{card.label}</p>
                      <card.icon className="w-3.5 h-3.5 text-slate-300" />
                    </div>
                    <div className="flex items-end gap-2">
                      <p className="text-xl md:text-2xl font-bold text-slate-900">{card.value}</p>
                      <span className={`w-2 h-2 rounded-full ${card.dot} mb-1.5`} />
                    </div>
                    <p className="text-[9px] text-slate-400 mt-0.5">{card.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom widgets */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {/* Bed Occupancy */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <p className="text-[10px] font-bold text-slate-700 mb-3">Bed Occupancy</p>
                <div className="flex items-center gap-3">
                  <DonutChart occupied={8} size={72} />
                  <div className="space-y-1.5 flex-1">
                    {[
                      { label: 'Occupied', count: 2, color: 'bg-indigo-500' },
                      { label: 'Available', count: 22, color: 'bg-emerald-400' },
                      { label: 'Maintenance', count: 0, color: 'bg-amber-400' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${item.color}`} />
                          <span className="text-[9px] text-slate-500">{item.label}</span>
                        </div>
                        <span className="text-[9px] font-semibold text-slate-700">{item.count}</span>
                      </div>
                    ))}
                    <p className="text-[9px] text-slate-400 pt-1 border-t border-slate-100">24 total beds</p>
                  </div>
                </div>
              </div>

              {/* Patient Flow */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <p className="text-[10px] font-bold text-slate-700 mb-3">Patient Flow (7 Days)</p>
                <div className="flex items-center justify-center h-[88px] bg-slate-50 rounded-lg border border-dashed border-slate-200">
                  <p className="text-[9px] text-slate-400">No patient flow data yet</p>
                </div>
              </div>

              {/* Inventory Alerts */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] font-bold text-slate-700">Inventory Alerts</p>
                  <button type="button" className="flex items-center gap-0.5 text-[9px] font-medium text-indigo-600">
                    Pharmacy <ExternalLink className="w-2.5 h-2.5" />
                  </button>
                </div>
                <div className="p-2.5 bg-rose-50 rounded-lg border border-rose-100">
                  <div className="flex items-center gap-1 mb-1.5">
                    <AlertTriangle className="w-3 h-3 text-rose-500" />
                    <span className="text-[9px] font-bold text-rose-600 tracking-wide">LOW STOCK</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-700">NS 500 ML</span>
                    <span className="px-2 py-0.5 text-[9px] font-bold text-rose-600 bg-rose-100 rounded-full">
                      4 left
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
