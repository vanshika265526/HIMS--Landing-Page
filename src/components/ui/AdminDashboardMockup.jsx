import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Receipt,
  FileText,
  History,
  ListOrdered,
  Monitor,
  Zap,
  Bell,
  RefreshCw,
  Search,
  Eye,
  ChevronLeft,
  LogOut,
  KeyRound,
  Calendar,
  Clock,
  BedDouble,
  CheckCircle2,
  Heart,
  ArrowRightLeft,
  ClipboardList,
  Pill,
  Activity,
  TrendingUp,
  Wallet,
  CreditCard,
  BarChart3,
  IndianRupee,
  Stethoscope,
  FlaskConical,
} from 'lucide-react'

/* ─── Data ─── */
const VIEWS = [
  { id: 'reception', label: 'Reception' },
  { id: 'finance', label: 'Finance' },
  { id: 'nurse', label: 'Nurse' },
]

const sidebarGroups = [
  {
    label: 'FRONT DESK',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard' },
      { icon: Users, label: 'Patient List', active: true },
      { icon: UserPlus, label: 'Register Patient' },
      { icon: Receipt, label: 'Master Billing' },
      { icon: FileText, label: 'Fee Receipt' },
      { icon: IndianRupee, label: 'IPD Settlement' },
      { icon: FileText, label: 'All Invoices' },
      { icon: History, label: 'Patient History' },
    ],
  },
  {
    label: 'QUEUE & TRIAGE',
    items: [
      { icon: ListOrdered, label: 'Queue Management' },
      { icon: Monitor, label: 'Token Display' },
      { icon: Zap, label: 'AI Triage' },
    ],
  },
]

const receptionStats = [
  { label: "Today's Registrations", value: '0', icon: UserPlus, color: 'bg-orange-50 text-orange-500' },
  { label: "Today's Appointments", value: '0', icon: Calendar, color: 'bg-blue-50 text-blue-500' },
  { label: 'Pending', value: '0', icon: Clock, color: 'bg-amber-50 text-amber-500' },
  { label: 'Completed', value: '0', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-500' },
  { label: 'Total Patients', value: '7', icon: Users, color: 'bg-violet-50 text-violet-500' },
  { label: 'IPD Admitted', value: '0', icon: BedDouble, color: 'bg-rose-50 text-rose-500' },
]

const patients = [
  { id: 'AVN-2026-00006', name: 'Rahul Mehta', age: '34 / M', phone: '9876543210', dept: 'General Medicine', registered: '30 Jun 2026', status: 'Registered', balance: '₹0', balanceColor: 'text-emerald-600' },
  { id: 'AVN-2026-00005', name: 'Priya Sharma', age: '28 / F', phone: '8765432109', dept: 'Gynaecology', registered: '29 Jun 2026', status: 'Registered', balance: '₹1,200', balanceColor: 'text-red-500' },
  { id: 'AVN-2026-00004', name: 'Amit Patel', age: '45 / M', phone: '7654321098', dept: 'Orthopaedics', registered: '28 Jun 2026', status: 'Registered', balance: '₹0', balanceColor: 'text-emerald-600' },
]

const financeMetrics = [
  { label: 'TOTAL REVENUE', value: '₹91,111', sub: '↑ Collected: ₹19,607', icon: TrendingUp, color: 'bg-emerald-50 text-emerald-500' },
  { label: 'OUTSTANDING', value: '₹71,504', sub: 'Pending collection', icon: Wallet, color: 'bg-amber-50 text-amber-500' },
  { label: 'TODAY COLLECTION', value: '₹0', sub: '0 transactions', icon: CreditCard, color: 'bg-blue-50 text-blue-500' },
  { label: 'IPD REVENUE', value: '₹0', sub: '0 admissions', icon: BedDouble, color: 'bg-violet-50 text-violet-500' },
  { label: 'OPD REVENUE', value: '₹19,607', sub: '7 patients', icon: Stethoscope, color: 'bg-orange-50 text-orange-500' },
  { label: 'LAB REVENUE', value: '₹0', sub: '0 tests', icon: FlaskConical, color: 'bg-cyan-50 text-cyan-500' },
  { label: 'PHARMACY', value: '₹0', sub: '0 dispensed', icon: Pill, color: 'bg-pink-50 text-pink-500' },
  { label: 'EXPENSES', value: '₹0', sub: 'This month', icon: BarChart3, color: 'bg-slate-100 text-slate-500' },
]

const nurseStats = [
  { label: 'PENDING TASKS', value: '0', icon: ClipboardList, color: 'bg-amber-50 text-amber-500' },
  { label: 'VITALS DUE', value: '0', icon: Heart, color: 'bg-emerald-50 text-emerald-500' },
  { label: 'MED DUE', value: '0', icon: Pill, color: 'bg-blue-50 text-blue-500' },
  { label: 'ASSIGNED BEDS', value: '2', icon: BedDouble, color: 'bg-pink-50 text-pink-500' },
]

const quickActions = [
  { label: 'Record Vitals', icon: Heart, color: 'text-rose-500 bg-rose-50' },
  { label: 'Administer Med', icon: Pill, color: 'text-blue-500 bg-blue-50' },
  { label: 'Shift Handover', icon: ArrowRightLeft, color: 'text-violet-500 bg-violet-50' },
  { label: 'Nursing Notes', icon: ClipboardList, color: 'text-emerald-500 bg-emerald-50' },
  { label: 'Bed Status', icon: BedDouble, color: 'text-amber-500 bg-amber-50' },
  { label: 'Patient Rounds', icon: Activity, color: 'text-cyan-500 bg-cyan-50' },
]

/* ─── Shared sub-components ─── */
function SidebarBrand() {
  return (
    <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/10">
      <div className="w-8 h-8 rounded-lg overflow-hidden ring-1 ring-white/20 shrink-0">
        <img src="/avani-logo.png" alt="" className="w-full h-full object-cover scale-110" />
      </div>
      <div>
        <p className="text-sm font-bold text-white leading-none">Avani</p>
        <p className="text-[10px] text-slate-400 mt-0.5">Hospitals</p>
      </div>
    </div>
  )
}

function Sidebar({ activeView }) {
  return (
    <aside className="hidden md:flex flex-col w-[170px] lg:w-[195px] shrink-0 bg-[#1a2340] text-slate-300">
      <SidebarBrand />
      <nav className="flex-1 py-3 overflow-y-auto text-[11px]">
        {sidebarGroups.map((group) => (
          <div key={group.label} className="mb-2">
            <p className="px-4 mb-1.5 text-[9px] font-semibold text-slate-500 tracking-wider">{group.label}</p>
            {group.items.map((item) => {
              const isActive = activeView === 'reception' && item.active
              return (
                <div
                  key={item.label}
                  className={`mx-2 mb-0.5 flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-default transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="p-3 border-t border-white/10 space-y-1">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-emerald-500 flex items-center justify-center text-[9px] font-bold text-white shrink-0">
            RR
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold text-white truncate">Ravi Receptionist</p>
            <p className="text-[9px] text-slate-500">Front Desk</p>
          </div>
        </div>
        {[
          { icon: KeyRound, label: 'Change Password' },
          { icon: LogOut, label: 'Logout' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 px-2 py-1.5 text-[10px] text-slate-500 hover:text-slate-300 cursor-default">
            <item.icon className="w-3 h-3" />
            {item.label}
          </div>
        ))}
        <div className="flex items-center gap-2 px-2 py-1.5 text-[10px] text-slate-500 cursor-default">
          <ChevronLeft className="w-3 h-3" />
          Collapse
        </div>
      </div>
    </aside>
  )
}

function TopHeader({ title, icon: Icon = Users }) {
  return (
    <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-white border-b border-slate-200/80">
      <div className="flex items-center gap-2 min-w-0">
        <div className="md:hidden w-7 h-7 rounded-lg overflow-hidden shrink-0">
          <img src="/avani-logo.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-slate-600" />
          </div>
          <span className="text-sm font-bold text-slate-800 truncate">{title}</span>
        </div>
      </div>
      <div className="hidden sm:flex flex-1 max-w-xs mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <div className="w-full h-8 pl-9 pr-12 bg-slate-50 border border-slate-200 rounded-lg flex items-center">
            <span className="text-[10px] text-slate-400">Search patients</span>
            <span className="absolute right-2 text-[9px] text-slate-400 bg-white border border-slate-200 rounded px-1.5 py-0.5">⌘ K</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button type="button" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-50">
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
        <button type="button" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-50 relative">
          <Bell className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-2">
        <p className="text-[9px] sm:text-[10px] font-medium text-slate-500 leading-tight">{label}</p>
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
      </div>
      <p className="text-xl sm:text-2xl font-bold text-slate-900">{value}</p>
    </div>
  )
}

/* ─── View: Reception ─── */
function ReceptionView() {
  const [tab, setTab] = useState('opd')

  return (
    <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] sm:text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-emerald-600 rounded-lg shadow-sm">
          <UserPlus className="w-3.5 h-3.5" />
          Register Patient
        </button>
        <button type="button" className="px-3 py-2 text-[10px] sm:text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg">
          Admit IPD
        </button>
        <button type="button" className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] sm:text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg">
          <Zap className="w-3.5 h-3.5" />
          AI Triage
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
        {receptionStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Tabs + filters */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 pt-3 border-b border-slate-100">
          <div className="flex gap-4">
            {[
              { id: 'opd', label: 'OPD Patients' },
              { id: 'ipd', label: 'IPD Patients' },
              { id: 'expected', label: 'Expected Today' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`pb-2.5 text-[11px] sm:text-xs font-semibold border-b-2 transition-colors ${
                  tab === t.id ? 'text-orange-500 border-orange-500' : 'text-slate-500 border-transparent hover:text-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-2 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <div className="h-9 pl-9 bg-slate-50 border border-slate-200 rounded-lg flex items-center">
                <span className="text-[10px] text-slate-400">Search by name, patient ID, or phone...</span>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="h-9 px-3 bg-white border border-slate-200 rounded-lg flex items-center text-[10px] text-slate-600">All Departments ▾</div>
              <div className="h-9 px-3 bg-white border border-slate-200 rounded-lg flex items-center text-[10px] text-slate-600">All Time ▾</div>
            </div>
          </div>

          {/* Table — scroll on mobile */}
          <div className="overflow-x-auto -mx-1">
            <table className="w-full min-w-[640px] text-[10px] sm:text-[11px]">
              <thead>
                <tr className="border-b border-slate-100">
                  {['Patient ID', 'Name', 'Age/Gender', 'Phone', 'Department', 'Registered', 'Status', 'Balance', 'Actions'].map((h) => (
                    <th key={h} className="py-2.5 px-2 text-left text-[9px] font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {patients.map((p) => (
                  <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-2 font-semibold text-orange-500">{p.id}</td>
                    <td className="py-2.5 px-2 font-medium text-slate-800">{p.name}</td>
                    <td className="py-2.5 px-2 text-slate-500">{p.age}</td>
                    <td className="py-2.5 px-2 text-slate-500">{p.phone}</td>
                    <td className="py-2.5 px-2 text-slate-600">{p.dept}</td>
                    <td className="py-2.5 px-2 text-slate-500">{p.registered}</td>
                    <td className="py-2.5 px-2">
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[9px] font-medium">{p.status}</span>
                    </td>
                    <td className={`py-2.5 px-2 font-semibold ${p.balanceColor}`}>{p.balance}</td>
                    <td className="py-2.5 px-2">
                      <button type="button" className="p-1 rounded text-slate-400 hover:text-orange-500 hover:bg-orange-50 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── View: Finance ─── */
function FinanceView() {
  const [tab, setTab] = useState('overview')
  const [period, setPeriod] = useState('this-month')

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'rate', label: 'Rate Catalog' },
  ]

  const periods = ['Today', 'This Week', 'This Month', 'Last Month', 'This Year']

  return (
    <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">Finance Dashboard</h2>
        <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">Revenue, collections, and departmental breakdown</p>
      </div>

      <div className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 text-[10px] sm:text-xs font-semibold rounded-full transition-colors ${
              tab === t.id
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {financeMetrics.map((m) => (
          <div key={m.label} className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-1.5">
              <p className="text-[8px] sm:text-[9px] font-bold text-slate-400 tracking-wide">{m.label}</p>
              <div className={`w-6 h-6 rounded-md flex items-center justify-center ${m.color}`}>
                <m.icon className="w-3 h-3" />
              </div>
            </div>
            <p className="text-lg sm:text-xl font-bold text-slate-900">{m.value}</p>
            <p className="text-[9px] text-slate-400 mt-0.5">{m.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {periods.map((p) => {
          const id = p.toLowerCase().replace(/ /g, '-')
          return (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(id)}
              className={`px-2.5 py-1 text-[9px] sm:text-[10px] font-medium rounded-full transition-colors ${
                period === id
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {p}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {['Revenue by Department', 'Revenue by Doctor'].map((title) => (
          <div key={title} className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-800 mb-3">{title}</p>
            {[
              { name: 'General Medicine', value: '₹12,400', pct: 63 },
              { name: 'Gynaecology', value: '₹5,200', pct: 27 },
              { name: 'Orthopaedics', value: '₹2,007', pct: 10 },
            ].map((row) => (
              <div key={row.name} className="mb-2.5 last:mb-0">
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-600">{row.name}</span>
                  <span className="font-semibold text-slate-800">{row.value}</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-400 to-emerald-500 rounded-full" style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── View: Nurse ─── */
function NurseView() {
  return (
    <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 via-orange-400 to-emerald-600 p-4 sm:p-5 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold tracking-widest opacity-80">WELCOME BACK</p>
            <h2 className="text-base sm:text-lg font-bold mt-0.5">Ravi Receptionist</h2>
            <p className="text-[10px] sm:text-xs opacity-80 mt-1">You have 0 pending tasks for your assigned wards</p>
          </div>
          <p className="text-[10px] opacity-70 shrink-0">Tuesday, 30 Jun 2026 · 02:27 pm</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {nurseStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
          <p className="text-xs font-bold text-slate-800 mb-3">Quick Actions</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                type="button"
                className="flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-100 hover:border-orange-200 hover:shadow-md transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color} group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-medium text-slate-700 text-center">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
          <p className="text-xs font-bold text-slate-800 mb-3">Alerts</p>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>
            <p className="text-sm font-semibold text-slate-800">All Caught Up</p>
            <p className="text-[10px] text-slate-400 mt-1">No pending alerts at this time</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Main export ─── */
export default function AdminDashboardMockup({ showBrowserChrome = false, className = '' }) {
  const [activeView, setActiveView] = useState('reception')

  const viewTitles = { reception: 'Reception', finance: 'Finance Dashboard', nurse: 'Nurse Dashboard' }
  const viewIcons = { reception: Users, finance: IndianRupee, nurse: Heart }

  return (
    <div className={`bg-[#f4f6f9] overflow-hidden ${className}`}>
      {showBrowserChrome && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-white border-b border-slate-200/80">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 max-w-sm mx-auto">
            <div className="h-5 bg-slate-50 rounded border border-slate-200 flex items-center justify-center">
              <span className="text-[10px] text-slate-400">app.avani-hims.in/staff/dashboard</span>
            </div>
          </div>
        </div>
      )}

      {/* View switcher — outside sidebar, above content */}
      <div className="flex items-center gap-1 px-3 py-2 bg-[#1a2340] md:bg-white md:border-b md:border-slate-200 overflow-x-auto">
        <div className="md:hidden flex items-center gap-2 mr-2 shrink-0">
          <div className="w-6 h-6 rounded overflow-hidden">
            <img src="/avani-logo.png" alt="" className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] font-bold text-white">Avani</span>
        </div>
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setActiveView(v.id)}
            className={`px-3 py-1.5 text-[10px] sm:text-xs font-semibold rounded-lg whitespace-nowrap transition-all duration-300 ${
              activeView === v.id
                ? 'bg-orange-500 text-white shadow-sm md:bg-orange-50 md:text-orange-600 md:border md:border-orange-200'
                : 'text-slate-400 hover:text-white md:text-slate-600 md:hover:bg-slate-50 md:hover:text-slate-800'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="flex min-h-[360px] sm:min-h-[420px] md:min-h-[520px]">
        <Sidebar activeView={activeView} />

        <main className="flex-1 min-w-0 flex flex-col">
          <TopHeader title={viewTitles[activeView]} icon={viewIcons[activeView]} />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 overflow-y-auto"
            >
              {activeView === 'reception' && <ReceptionView />}
              {activeView === 'finance' && <FinanceView />}
              {activeView === 'nurse' && <NurseView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
