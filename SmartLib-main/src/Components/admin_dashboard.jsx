
import { useState } from 'react'
import {
  BookOpen, LayoutDashboard, Library, Tags, Boxes,
  BookCheck, Clock3, CalendarCheck, GraduationCap,
  Users, ShieldCheck, UserCheck, Wallet, Receipt,
  ChartColumn, FileSpreadsheet, Bell, Settings,
  UserCog, CircleHelp, LogOut, Menu, X, Search,
  ChevronDown, Download, RefreshCw, BookPlus,
  UserPlus, ArrowRight, MoreHorizontal
} from 'lucide-react'

const navGroups = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard, link: '#overview' },
    ],
  },
  {
    title: 'Library Management',
    items: [
      { name: 'Manage Books', icon: Library, link: '#statistics' },
      { name: 'Book Categories', icon: Tags, link: '#performance' },
      { name: 'Book Inventory', icon: Boxes, link: '#performance' },
      { name: 'Issued Books', icon: BookCheck, link: '#performance' },
      { name: 'Overdue Books', icon: Clock3, link: '#overdue-fines' },
      { name: 'Reservations', icon: CalendarCheck, link: '#statistics' },
    ],
  },
  {
    title: 'User Management',
    items: [
      { name: 'Students', icon: GraduationCap, link: '#user-management' },
      { name: 'Librarians', icon: Users, link: '#user-management' },
      { name: 'Administrators', icon: ShieldCheck, link: '#user-management' },
      { name: 'Pending Approvals', icon: UserCheck, link: '#pending-approvals', count: 4 },
    ],
  },
  {
    title: 'Financial Management',
    items: [
      { name: 'Fine Management', icon: Wallet, link: '#overdue-fines' },
      { name: 'Payment Records', icon: Receipt, link: '#overdue-fines' },
    ],
  },
  {
    title: 'Analytics & System',
    items: [
      { name: 'Library Analytics', icon: ChartColumn, link: '#performance' },
      { name: 'Reports', icon: FileSpreadsheet, link: '#reports' },
      { name: 'Notifications', icon: Bell, link: '#notifications' },
      { name: 'System Settings', icon: Settings, link: '#quick-actions' },
    ],
  },
]

const statistics = [
  { title: 'Total Books', value: '12,450', desc: 'Total registered book copies.', icon: Library },
  { title: 'Available Books', value: '8,240', desc: 'Books currently available.', icon: BookOpen },
  { title: 'Issued Books', value: '3,120', desc: 'Books currently borrowed.', icon: BookCheck },
  { title: 'Overdue Books', value: '245', desc: 'Books past their due dates.', icon: Clock3, orange: true },
  { title: 'Total Students', value: '2,850', desc: 'Registered student accounts.', icon: GraduationCap },
  { title: 'Total Librarians', value: '18', desc: 'Active library staff.', icon: Users },
  { title: 'Active Reservations', value: '156', desc: 'Currently active reservations.', icon: CalendarCheck },
  { title: 'Pending Fines', value: '₹24,500', desc: 'Outstanding library fines.', icon: Wallet, dark: true },
]

const users = [
  ['Aarav Mehta', 'BCA-2026-041', 'aarav.mehta@smartlib.edu', 'Student', 'Aug 14, 2026', 'ACTIVE'],
  ['Dr. Meera Kulkarni', 'LIB-2024-007', 'meera.k@smartlib.edu', 'Librarian', 'Jan 10, 2024', 'ACTIVE'],
  ['Vikramaditya Rao', 'ADM-2023-001', 'v.rao@smartlib.edu', 'Administrator', 'Jun 02, 2023', 'VERIFIED'],
]

const overdueBooks = [
  ['Rohan Deshmukh', 'BCA-2025-112', 'Computer Networks', 'Nov 26, 2026', '12 DAYS', '₹240', 'UNPAID'],
  ['Ananya Nair', 'MCA-2026-019', 'Discrete Mathematics', 'Dec 02, 2026', '6 DAYS', '₹120', 'PARTIAL'],
]

const periods = ['Today', 'This Week', 'This Month', 'This Year']

function SectionHeading({ title, subtitle }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 className="font-display text-xl font-bold text-[#111111]">{title}</h2>
      {subtitle && (
        <span className="font-mono text-[11px] tracking-wider text-[#49473F]">
          {subtitle}
        </span>
      )}
    </div>
  )
}

function AdminDashboard({
  adminName = 'Vikramaditya Rao',
  onLogout,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [period, setPeriod] = useState('This Month')
  const [circPeriod, setCircPeriod] = useState('Monthly')
  const [search, setSearch] = useState('')

  const initials = adminName
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const handleLogout = () => {
    if (onLogout) {
      onLogout()
    } else {
      window.location.href = '/admin-login'
    }
  }

  return (
    <div className="min-h-screen bg-[#F3EEE3] text-[#111111]">

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar backdrop"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#F5F0E5] border-r border-[#CAC6BC] flex flex-col justify-between transition-transform duration-200 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>

        <div className="min-h-0 overflow-y-auto">

          {/* Logo */}
          <div className="h-16 px-6 border-b border-[#CAC6BC] flex items-center justify-between">

            <a href="/" className="flex items-center gap-2">
              <span className="w-8 h-8 bg-[#111111] text-[#F3EEE3] rounded flex items-center justify-center">
                <BookOpen size={18} />
              </span>

              <span>
                <span className="block font-display font-bold text-lg leading-tight">SmartLib</span>
                <span className="block font-mono text-[10px] tracking-widest text-[#AA3700]">
                  ADMIN CONSOLE
                </span>
              </span>
            </a>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>

          </div>

          {/* Navigation */}
          <nav className="p-4 flex flex-col gap-5">

            {navGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-1">

                <p className="px-2 mb-1 font-mono text-[11px] uppercase tracking-wider text-[#49473F]">
                  {group.title}
                </p>

                {group.items.map((item) => {
                  const Icon = item.icon
                  const active = item.name === 'Dashboard'

                  return (
                    <a
                      key={item.name}
                      href={item.link}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between gap-2 px-2 py-2 rounded text-sm transition-colors ${
                        active
                          ? 'bg-[#D9541E] text-[#111111] font-semibold'
                          : 'text-[#111111] hover:bg-[#E7E2D7] hover:text-[#AA3700]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={17} />
                        {item.name}
                      </span>

                      {item.count && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#111111] text-[#F3EEE3] font-mono text-[10px]">
                          {item.count}
                        </span>
                      )}
                    </a>
                  )
                })}

              </div>
            ))}

          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="p-4 border-t border-[#CAC6BC] bg-[#F5F0E5] flex flex-col gap-1">

          <a href="#overview" className="flex items-center gap-2 px-2 py-2 text-sm text-[#49473F] hover:text-[#111111]">
            <UserCog size={17} /> Admin Profile
          </a>

          <a href="#notifications" className="flex items-center gap-2 px-2 py-2 text-sm text-[#49473F] hover:text-[#111111]">
            <CircleHelp size={17} /> Help & Support
          </a>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-2 py-2 text-sm font-semibold text-[#AA3700] hover:bg-[#E7E2D7] rounded"
          >
            <LogOut size={17} /> Logout
          </button>

        </div>
      </aside>

      {/* Main Wrapper */}
      <div className="min-h-screen lg:ml-64">

        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-16 bg-[#F3EEE3] border-b border-[#CAC6BC] px-4 md:px-8 flex items-center justify-between gap-4">

          <div className="flex items-center gap-3 min-w-0">

            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded border border-[#CAC6BC] flex items-center justify-center"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>

            <h1 className="font-display font-bold text-lg md:text-xl truncate">
              Admin Dashboard
            </h1>

          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#49473F]" />

            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search users, books, transactions..."
              className="w-full rounded border border-[#CAC6BC] bg-[#F5F0E5] pl-10 pr-4 py-2 text-sm outline-none focus:border-[#D9541E]"
            />
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3">

            <span className="hidden xl:block font-mono text-[11px] text-[#49473F]">
              DEC 08, 2026
            </span>

            <a
              href="#notifications"
              className="relative w-9 h-9 rounded border border-[#CAC6BC] bg-[#F5F0E5] flex items-center justify-center"
              aria-label="Notifications"
            >
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D9541E]" />
            </a>

            <div className="relative">

              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded border border-[#CAC6BC] bg-[#F5F0E5]"
                aria-expanded={profileOpen}
              >
                <span className="w-7 h-7 rounded bg-[#111111] text-[#F3EEE3] flex items-center justify-center font-mono text-xs">
                  {initials}
                </span>

                <span className="hidden sm:block text-left">
                  <span className="block text-xs font-semibold">{adminName}</span>
                  <span className="block text-[10px] font-mono text-[#AA3700]">SUPER ADMIN</span>
                </span>

                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md border border-[#CAC6BC] bg-[#F5F0E5] p-2 shadow-lg">
                  <a href="#overview" className="block p-2 text-sm hover:bg-[#E7E2D7] rounded">
                    Admin Profile
                  </a>
                  <a href="#quick-actions" className="block p-2 text-sm hover:bg-[#E7E2D7] rounded">
                    System Settings
                  </a>
                  <button onClick={handleLogout} className="w-full text-left p-2 text-sm text-[#AA3700] hover:bg-[#E7E2D7] rounded">
                    Logout
                  </button>
                </div>
              )}

            </div>

          </div>
        </header>

        {/* Dashboard Content */}
        <main className="max-w-[1440px] mx-auto w-full p-4 md:p-8 flex flex-col gap-8">

          {/* Welcome Banner */}
          <section id="overview" className="rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

            <div className="lg:col-span-8 flex flex-col items-start gap-5">

              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#AA3700]">
                  <span className="w-2 h-2 rounded-full bg-[#D9541E]" />
                  ENTERPRISE CONTROL CENTER
                </span>
                <span className="font-mono text-[11px] text-[#49473F]">
                  · TUESDAY, DEC 08, 2026
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">
                  Welcome back, Administrator!
                </h2>
                <p className="mt-2 text-sm md:text-base text-[#49473F]">
                  Here's an overview of your library ecosystem and its performance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">

                <div className="flex flex-wrap gap-1 p-1 rounded border border-[#CAC6BC] bg-[#F3EEE3]">
                  {periods.map(p => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={`px-3 py-1.5 rounded text-xs font-semibold ${
                        period === p
                          ? 'bg-[#111111] text-[#F3EEE3]'
                          : 'text-[#49473F] hover:text-[#111111]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D9541E] hover:bg-[#AA3700] hover:text-white text-sm font-semibold"
                >
                  <Download size={16} /> Download Report
                </button>

                <button
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-2 px-4 py-2 rounded border border-[#7A776E] text-sm font-semibold hover:border-black"
                >
                  <RefreshCw size={15} /> Refresh Data
                </button>

              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-lg border border-[#CAC6BC] overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrATykBU35xX37OPC4VgX1F8UOSmv5aNgciy_lGtmUM7wQu1vid-8y8X--1hMYJ9bjy09KsSRcFXHQiik35c9n0BjnS2dvp0s7scm3Lf3icLzPgF-isZ5FCC2AJHyzM0ad5DvZk8LFjwGeWa9ittMlUQYbsf0xa3v31gPooU4FESvsq3KnzwY6cn0TMfuHfEd5OhNdEtX7KjWa_NdX1VcO65QvJ_2C9VU0i15oVX6-7-ic0TeAZoaPedhymbvGB8GGYM2mrF"
                  alt="Library administration"
                  className="w-full h-44 object-cover"
                />
              </div>
            </div>

          </section>

          {/* Statistics */}
          <section id="statistics" className="flex flex-col gap-4">

            <SectionHeading title="Overall Library Statistics" subtitle="ILLUSTRATIVE SAMPLE DATA" />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

              {statistics.map((stat) => {
                const Icon = stat.icon

                return (
                  <article
                    key={stat.title}
                    className={`rounded-lg border p-5 flex flex-col justify-between gap-5 ${
                      stat.dark
                        ? 'bg-[#111111] border-[#323029] text-[#F3EEE3]'
                        : 'bg-[#F5F0E5] border-[#CAC6BC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-sm font-semibold ${stat.dark ? 'text-[#CAC6BC]' : 'text-[#49473F]'}`}>
                        {stat.title}
                      </span>

                      <span className={`w-9 h-9 rounded border flex items-center justify-center ${
                        stat.dark
                          ? 'bg-[#1C1B1B] border-[#323029]'
                          : 'bg-[#F3EEE3] border-[#CAC6BC] text-[#AA3700]'
                      }`}>
                        <Icon size={17} />
                      </span>
                    </div>

                    <div>
                      <p className={`font-display text-2xl font-bold ${
                        stat.orange ? 'text-[#AA3700]' : ''
                      }`}>
                        {stat.value}
                      </p>
                      <p className={`text-xs mt-1 ${stat.dark ? 'text-[#CAC6BC]' : 'text-[#49473F]'}`}>
                        {stat.desc}
                      </p>
                    </div>
                  </article>
                )
              })}

            </div>
          </section>

          {/* Performance */}
          <section id="performance" className="flex flex-col gap-4">

            <SectionHeading
              title="Library Performance Overview"
              subtitle="CIRCULATION · ACTIVITY · INVENTORY"
            />

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">

              {/* Circulation Chart */}
              <article className="xl:col-span-7 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col gap-4">

                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <h3 className="font-semibold">Book Circulation Analytics</h3>
                    <p className="text-xs text-[#49473F] mt-1">Books issued vs. returned over time.</p>
                  </div>

                  <div className="flex gap-1 p-1 rounded border border-[#CAC6BC]">
                    {['Weekly', 'Monthly', 'Yearly'].map(p => (
                      <button
                        key={p}
                        onClick={() => setCircPeriod(p)}
                        className={`px-2.5 py-1 rounded text-xs ${
                          circPeriod === p
                            ? 'bg-[#D9541E] text-[#111111]'
                            : 'text-[#49473F]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full overflow-hidden">
                  <svg viewBox="0 0 600 200" className="w-full h-48" role="img" aria-label="Book circulation line chart">

                    {[20, 65, 110, 155].map(y => (
                      <line key={y} x1="40" y1={y} x2="580" y2={y} stroke="#CAC6BC" strokeDasharray="3 3" />
                    ))}

                    {['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map((m, i) => (
                      <text key={m} x={65 + i * 90} y="180" fill="#49473F" fontSize="11" fontFamily="monospace" textAnchor="middle">
                        {m}
                      </text>
                    ))}

                    <polyline
                      fill="none"
                      stroke="#D9541E"
                      strokeWidth="3"
                      points="75,98 165,82 255,60 345,70 435,44 525,32"
                    />

                    <polyline
                      fill="none"
                      stroke="#111111"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                      points="75,112 165,94 255,76 345,78 435,58 525,46"
                    />

                    {[[75,98],[165,82],[255,60],[345,70],[435,44],[525,32]].map(([x,y]) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#D9541E" />
                    ))}

                    {[[75,112],[165,94],[255,76],[345,78],[435,58],[525,46]].map(([x,y]) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#111111" />
                    ))}

                  </svg>
                </div>

                <div className="flex flex-wrap gap-6 border-t border-[#CAC6BC] pt-3 font-mono text-[11px]">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-[#D9541E]" />
                    ISSUED (3,120)
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-black" />
                    RETURNED (2,875)
                  </span>
                </div>

              </article>

              {/* User Activity */}
              <article className="xl:col-span-5 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col gap-4">

                <div>
                  <h3 className="font-semibold">User Activity</h3>
                  <p className="text-xs text-[#49473F] mt-1">Student borrowing activity across recent periods.</p>
                </div>

                <div className="h-48 flex items-end justify-between gap-2 border-b border-[#CAC6BC] pb-2">

                  {[
                    ['JUL', 410, 52],
                    ['AUG', 520, 66],
                    ['SEP', 680, 85],
                    ['OCT', 590, 74],
                    ['NOV', 740, 92],
                    ['DEC', 790, 98],
                  ].map(([month, value, height]) => (
                    <div key={month} className="flex-1 h-full flex flex-col items-center justify-end gap-1.5">
                      <span className="font-mono text-[10px] text-[#49473F]">{value}</span>
                      <div
                        className={`w-full max-w-9 rounded-t ${['SEP', 'NOV', 'DEC'].includes(month) ? 'bg-[#D9541E]' : 'bg-[#111111]'}`}
                        style={{ height: `${height}%` }}
                      />
                      <span className="font-mono text-[10px] text-[#49473F]">{month}</span>
                    </div>
                  ))}

                </div>

                <div className="flex justify-between font-mono text-[10px] text-[#49473F]">
                  <span>PEAK: DEC (790)</span>
                  <span>AVG: 622 / MO</span>
                </div>

              </article>

              {/* Category Distribution */}
              <article className="xl:col-span-6 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col gap-4">

                <div>
                  <h3 className="font-semibold">Book Category Distribution</h3>
                  <p className="text-xs text-[#49473F] mt-1">Collection share across primary academic disciplines.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-7">

                  <div className="relative w-40 h-40 shrink-0">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      <circle cx="60" cy="60" r="44" fill="none" stroke="#E7E2D7" strokeWidth="18" />
                      <circle cx="60" cy="60" r="44" fill="none" stroke="#D9541E" strokeWidth="18" strokeDasharray="94 276.46" />
                      <circle cx="60" cy="60" r="44" fill="none" stroke="#111111" strokeWidth="18" strokeDasharray="66 276.46" strokeDashoffset="-94" />
                      <circle cx="60" cy="60" r="44" fill="none" stroke="#7A776E" strokeWidth="18" strokeDasharray="50 276.46" strokeDashoffset="-160" />
                      <circle cx="60" cy="60" r="44" fill="none" stroke="#AA3700" strokeWidth="18" strokeDasharray="39 276.46" strokeDashoffset="-210" />
                      <circle cx="60" cy="60" r="44" fill="none" stroke="#CAC6BC" strokeWidth="18" strokeDasharray="27.46 276.46" strokeDashoffset="-249" />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-lg font-bold">12.4k</span>
                      <span className="font-mono text-[9px]">COPIES</span>
                    </div>
                  </div>

                  <div className="flex-1 w-full flex flex-col gap-3 text-sm">
                    {[
                      ['Computer Science', '34%', '#D9541E'],
                      ['Mathematics', '24%', '#111111'],
                      ['Physics', '18%', '#7A776E'],
                      ['Chemistry', '14%', '#AA3700'],
                      ['Literature', '10%', '#CAC6BC'],
                    ].map(([name, value, color]) => (
                      <div key={name} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                          {name}
                        </span>
                        <span className="font-mono text-xs text-[#49473F]">{value}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </article>

              {/* Inventory Status */}
              <article className="xl:col-span-6 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col justify-between gap-5">

                <div>
                  <h3 className="font-semibold">Library Inventory Status</h3>
                  <p className="text-xs text-[#49473F] mt-1">Real-time status breakdown of all 12,450 registered copies.</p>
                </div>

                <div className="h-5 w-full rounded-full overflow-hidden flex border border-[#CAC6BC]">
                  <div className="bg-[#111111]" style={{ width: '66%' }} />
                  <div className="bg-[#D9541E]" style={{ width: '25%' }} />
                  <div className="bg-[#7A776E]" style={{ width: '7%' }} />
                  <div className="bg-[#CAC6BC]" style={{ width: '2%' }} />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    ['AVAILABLE', '8,240', '#111111'],
                    ['ISSUED', '3,120', '#D9541E'],
                    ['RESERVED', '845', '#7A776E'],
                    ['UNAVAILABLE', '245', '#CAC6BC'],
                  ].map(([label, value, color]) => (
                    <div key={label} className="rounded border border-[#CAC6BC] bg-[#F3EEE3] p-3">
                      <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#49473F]">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                        {label}
                      </span>
                      <p className="font-display font-bold mt-2">{value}</p>
                    </div>
                  ))}
                </div>

              </article>

            </div>
          </section>

          {/* User Management */}
          <section id="user-management" className="flex flex-col gap-4">

            <SectionHeading title="User Management" subtitle="ROLE DIRECTORY & ACCOUNT STATUS" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {[
                { title: 'Students', total: '2,850', active: '2,690', pending: '160', label: 'INACTIVE' },
                { title: 'Librarians', total: '18', active: '15', pending: '3', label: 'PENDING' },
                { title: 'Administrators', total: '5', active: '4', pending: '1', label: 'PENDING', dark: true },
              ].map((role) => (
                <article key={role.title} className={`rounded-lg border p-5 flex flex-col gap-5 ${
                  role.dark ? 'bg-[#111111] border-[#323029] text-[#F3EEE3]' : 'bg-[#F5F0E5] border-[#CAC6BC]'
                }`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold">{role.title}</h3>
                    <Users size={20} />
                  </div>

                  <div className={`grid grid-cols-3 gap-2 border-t pt-3 ${role.dark ? 'border-[#323029]' : 'border-[#CAC6BC]'}`}>
                    <div>
                      <span className="font-mono text-[9px] opacity-70">TOTAL</span>
                      <p className="font-semibold text-lg">{role.total}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[9px] opacity-70">ACTIVE</span>
                      <p className="font-semibold text-lg">{role.active}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[9px] opacity-70">{role.label}</span>
                      <p className="font-semibold text-lg text-[#AA3700]">{role.pending}</p>
                    </div>
                  </div>

                  <button className={`w-full py-2 rounded border text-xs font-semibold ${
                    role.dark
                      ? 'bg-[#D9541E] border-[#D9541E] text-black hover:bg-[#AA3700]'
                      : 'border-[#7A776E] hover:border-black'
                  }`}>
                    Manage {role.title}
                  </button>
                </article>
              ))}

            </div>

            {/* Users Table */}
            <div className="rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-4 md:p-5 overflow-x-auto">
              <table className="w-full min-w-[850px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#CAC6BC] font-mono text-[10px] uppercase text-[#49473F]">
                    {['Name', 'User ID', 'Email', 'Role', 'Registration Date', 'Account Status', 'Actions'].map(x => (
                      <th key={x} className="py-3 pr-4">{x}</th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#CAC6BC] text-sm">
                  {users
                    .filter(user => user.join(' ').toLowerCase().includes(search.toLowerCase()))
                    .map(user => (
                      <tr key={user[1]}>
                        {user.map((value, i) => (
                          <td key={i} className={`py-3 pr-4 ${i === 1 ? 'font-mono text-xs text-[#49473F]' : ''}`}>
                            {i === 5 ? (
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                                <span className="w-2 h-2 rounded-full bg-[#D9541E]" />
                                {value}
                              </span>
                            ) : value}
                          </td>
                        ))}
                        <td className="py-3 text-right">
                          <button className="px-3 py-1 rounded border border-[#7A776E] text-xs hover:border-black">
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

          </section>

          {/* Pending Approvals */}
          <section id="pending-approvals" className="rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col gap-5">

            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <div>
                <h2 className="font-display text-xl font-bold">Pending Approvals</h2>
                <p className="text-sm text-[#49473F] mt-1">
                  Librarian registration requests and restricted administrator access requests.
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#AA3700]">
                4 REQUESTS AWAITING REVIEW
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

              <article className="rounded-lg border border-[#CAC6BC] bg-[#F3EEE3] p-4 flex flex-col gap-4">
                <div className="flex justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] text-[#AA3700]">LIBRARIAN REGISTRATION</span>
                    <h3 className="font-semibold mt-1">Kavita Deshpande</h3>
                    <p className="text-xs text-[#49473F]">kavita.d@centraluniv.edu</p>
                  </div>
                  <span className="text-[10px] font-mono text-[#AA3700] border border-[#CAC6BC] rounded-full px-2 py-1 h-fit">PENDING</span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-[#CAC6BC] pt-3 text-xs">
                  <div><span className="block font-mono text-[9px] text-[#49473F]">EMPLOYEE ID</span>EMP-LIB-419</div>
                  <div><span className="block font-mono text-[9px] text-[#49473F]">INSTITUTION</span>Central Science Library</div>
                  <div><span className="block font-mono text-[9px] text-[#49473F]">REQUEST DATE</span>Dec 07, 2026</div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded bg-[#D9541E] text-xs font-semibold hover:bg-[#AA3700]">Approve</button>
                  <button className="px-4 py-2 rounded border border-[#7A776E] text-xs">Reject</button>
                  <button className="px-3 py-2 text-xs text-[#49473F]">View Details</button>
                </div>
              </article>

              <article className="rounded-lg border border-[#323029] bg-[#111111] text-[#F3EEE3] p-4 flex flex-col gap-4">
                <div className="flex justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px]">● ADMINISTRATOR ACCESS</span>
                    <h3 className="font-semibold mt-1">Siddharth Nair</h3>
                    <p className="text-xs text-[#CAC6BC]">s.nair@centraluniv.edu</p>
                  </div>
                  <span className="text-[10px] font-mono border border-[#323029] rounded-full px-2 py-1 h-fit">REVIEW</span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-[#323029] pt-3 text-xs">
                  <div><span className="block font-mono text-[9px] text-[#CAC6BC]">ADMIN ID</span>ADM-REQ-014</div>
                  <div><span className="block font-mono text-[9px] text-[#CAC6BC]">INSTITUTION</span>University Systems Office</div>
                  <div><span className="block font-mono text-[9px] text-[#CAC6BC]">REQUEST DATE</span>Dec 08, 2026</div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded bg-[#D9541E] text-black text-xs font-semibold hover:bg-[#AA3700]">Approve</button>
                  <button className="px-4 py-2 rounded border border-[#323029] text-xs">Reject</button>
                  <button className="px-3 py-2 text-xs text-[#CAC6BC]">View Details</button>
                </div>
              </article>

            </div>
          </section>

          {/* Overdue Books and Fines */}
          <section id="overdue-fines" className="rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col gap-5">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold">Overdue Books & Fine Management</h2>
                <p className="text-sm text-[#49473F] mt-1">System-wide overdue tracking and fine collection status.</p>
              </div>

              <a href="#overdue-fines" className="px-4 py-2 rounded border border-[#7A776E] text-xs font-semibold">
                View All Records
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                ['TOTAL OVERDUE BOOKS', '245'],
                ['TOTAL PENDING FINES', '₹24,500'],
                ['FINES COLLECTED', '₹68,400'],
                ['OUTSTANDING PAYMENTS', '₹24,500'],
              ].map(([label, value], i) => (
                <div key={label} className="rounded border border-[#CAC6BC] bg-[#F3EEE3] p-3">
                  <span className="font-mono text-[9px] text-[#49473F]">{label}</span>
                  <p className={`font-display text-lg font-bold mt-2 ${i === 0 || i === 3 ? 'text-[#AA3700]' : ''}`}>
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#CAC6BC] font-mono text-[10px] uppercase text-[#49473F]">
                    {['Student Name', 'Student ID', 'Book Title', 'Due Date', 'Days Overdue', 'Fine Amount', 'Payment Status'].map(x => (
                      <th key={x} className="py-3 pr-4">{x}</th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#CAC6BC] text-sm">
                  {overdueBooks.map(book => (
                    <tr key={book[1]}>
                      {book.map((value, i) => (
                        <td key={i} className={`py-3 pr-4 ${i === 1 || i === 4 || i === 5 ? 'font-mono text-xs' : ''} ${i === 4 ? 'text-[#AA3700]' : ''}`}>
                          {i === 6 ? (
                            <span className="rounded-full border border-[#CAC6BC] px-2 py-1 font-mono text-[9px] text-[#AA3700]">
                              {value}
                            </span>
                          ) : value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </section>

          {/* Quick Actions */}
          <section id="quick-actions" className="flex flex-col gap-4">

            <h2 className="font-display text-xl font-bold">Quick Actions</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {[
                { title: 'Add New Book', desc: 'Catalog new editions and ISBNs.', icon: BookPlus, orange: true },
                { title: 'Register Student', desc: 'Create a verified student account.', icon: UserPlus, dark: true },
                { title: 'Add Librarian', desc: 'Invite and provision staff access.', icon: UserCheck },
                { title: 'Manage Users', desc: 'Review roles and permissions.', icon: Users },
                { title: 'Generate Reports', desc: 'Export PDF and CSV summaries.', icon: FileSpreadsheet },
                { title: 'View System Analytics', desc: 'Inspect circulation and trends.', icon: ChartColumn },
              ].map((action) => {
                const Icon = action.icon

                return (
                  <button
                    key={action.title}
                    className={`text-left p-5 rounded-lg border flex items-center gap-4 transition-colors ${
                      action.orange
                        ? 'bg-[#D9541E] border-[#D9541E] hover:bg-[#AA3700]'
                        : action.dark
                          ? 'bg-[#111111] border-[#111111] text-[#F3EEE3] hover:bg-[#1C1B1B]'
                          : 'bg-[#F5F0E5] border-[#CAC6BC] hover:border-[#D9541E]'
                    }`}
                  >
                    <span className={`w-10 h-10 shrink-0 rounded flex items-center justify-center ${
                      action.orange || action.dark
                        ? 'bg-[#111111] text-[#F3EEE3]'
                        : 'bg-[#F3EEE3] border border-[#CAC6BC] text-[#AA3700]'
                    }`}>
                      <Icon size={20} />
                    </span>

                    <span>
                      <span className="block font-semibold">{action.title}</span>
                      <span className={`block text-xs mt-1 ${
                        action.dark ? 'text-[#CAC6BC]' : 'text-[#49473F]'
                      }`}>
                        {action.desc}
                      </span>
                    </span>

                  </button>
                )
              })}

            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-[#CAC6BC] pt-5 pb-3 flex flex-wrap justify-between gap-3 text-xs text-[#49473F]">
            <span>SmartLib Admin Console © 2026</span>
            <span className="font-mono">SECURE ADMIN ENVIRONMENT</span>
          </footer>

        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
