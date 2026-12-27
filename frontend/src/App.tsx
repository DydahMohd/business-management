import { useState, type ReactNode } from "react";
import {
  Activity, ArrowDownLeft, ArrowUpRight, Bell, Boxes, BriefcaseBusiness,
  CalendarDays, ChartNoAxesCombined, ChevronDown, CircleHelp, CreditCard,
  FileBarChart, LayoutDashboard, Menu, Package, Plus, Search, Settings,
  ShoppingBag, ShoppingCart, Truck, Wallet, X,
} from "lucide-react";

type Section = "overview" | "sales" | "purchases" | "products" | "expenses" | "reports";

const navigation: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Muhtasari", icon: LayoutDashboard },
  { id: "sales", label: "Mauzo", icon: ShoppingCart },
  { id: "purchases", label: "Manunuzi", icon: ShoppingBag },
  { id: "products", label: "Bidhaa na Stock", icon: Package },
  { id: "expenses", label: "Matumizi", icon: Wallet },
  { id: "reports", label: "Ripoti", icon: FileBarChart },
];

const money = (value: number) =>
  new Intl.NumberFormat("sw-TZ", { style: "currency", currency: "TZS", maximumFractionDigits: 0 }).format(value);

function App() {
  const [section, setSection] = useState<Section>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeLabel = navigation.find((item) => item.id === section)?.label ?? "Muhtasari";

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="mobile-scrim" aria-label="Funga menyu" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><BriefcaseBusiness size={21} /></div>
          <div><strong>Business</strong><span>MANAGEMENT</span></div>
          <button className="icon-button sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Funga menyu"><X size={19} /></button>
        </div>

        <div className="business-switcher">
          <div className="business-avatar">BM</div>
          <div className="business-name"><strong>Biashara yangu</strong><span>Owner account</span></div>
          <ChevronDown size={16} className="muted-icon" />
        </div>

        <div className="nav-label">MENU KUU</div>
        <nav className="navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${section === id ? "active" : ""}`} onClick={() => { setSection(id); setSidebarOpen(false); }}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {id === "expenses" && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="nav-label tools-label">USIMAMIZI</div>
        <nav className="navigation">
          <button className="nav-item" onClick={() => setSection("overview")}><CreditCard size={18} /><span>Fedha na akaunti</span></button>
          <button className="nav-item" onClick={() => setSection("reports")}><ChartNoAxesCombined size={18} /><span>Uchambuzi</span></button>
          <button className="nav-item" onClick={() => setSection("overview")}><Settings size={18} /><span>Mipangilio</span></button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card"><CircleHelp size={18} /><div><strong>Unahitaji msaada?</strong><span>Angalia mwongozo wa mfumo</span></div></div>
          <div className="profile">
            <div className="profile-avatar">O</div>
            <div><strong>Owner</strong><span>Msimamizi wa biashara</span></div>
            <ChevronDown size={16} className="muted-icon" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-trigger" onClick={() => setSidebarOpen(true)} aria-label="Fungua menyu"><Menu size={21} /></button>
            <div className="breadcrumbs">Business Management <span>/</span> <strong>{activeLabel}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="search-box"><Search size={17} /><input placeholder="Tafuta chochote..." aria-label="Tafuta" /><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Arifa"><Bell size={19} /><i /></button>
            <div className="top-avatar">O</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><CalendarDays size={14} /> {new Intl.DateTimeFormat("sw-TZ", { dateStyle: "full" }).format(new Date())}</div>
              <h1>{section === "overview" ? "Karibu kwenye biashara yako" : activeLabel}</h1>
              <p>{section === "overview" ? "Huu hapa ni muhtasari wa shughuli na mwenendo wa biashara yako." : `Simamia taarifa za ${activeLabel.toLowerCase()} za biashara yako.`}</p>
            </div>
            <button className="primary-button" onClick={() => setSection(section === "overview" ? "sales" : section)}><Plus size={17} /> Rekodi muamala</button>
          </div>

          <div className="notice"><Activity size={17} /><span>Muonekano wa awali — takwimu zitaonekana baada ya kuunganisha dashboard na API na kurekodi miamala halisi.</span></div>

          <section className="stats-grid">
            <StatCard title="Mauzo ya leo" value={money(0)} change="Jumla ya mauzo ya siku" icon={<ArrowUpRight size={18} />} tone="green" />
            <StatCard title="Manunuzi ya mwezi" value={money(0)} change="Bidhaa zilizonunuliwa" icon={<ShoppingBag size={18} />} tone="blue" />
            <StatCard title="Matumizi ya mwezi" value={money(0)} change="Gharama za uendeshaji" icon={<ArrowDownLeft size={18} />} tone="orange" />
            <StatCard title="Faida halisi" value={money(0)} change="Baada ya gharama zote" icon={<ChartNoAxesCombined size={18} />} tone="purple" />
          </section>

          <section className="content-grid">
            <div className="panel performance-panel">
              <div className="panel-heading"><div><h2>Mwenendo wa fedha</h2><p>Mauzo, manunuzi na matumizi</p></div><button className="period-select">Miezi 6 <ChevronDown size={15} /></button></div>
              <div className="chart-placeholder">
                <div className="chart-y-labels"><span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span></div>
                <div className="chart-area">
                  {[0, 1, 2, 3, 4].map((n) => <div className="chart-gridline" key={n} />)}
                  <div className="empty-chart"><div className="empty-chart-icon"><ChartNoAxesCombined size={23} /></div><strong>Hakuna taarifa bado</strong><span>Chati itaonyesha mwenendo baada ya kurekodi miamala.</span></div>
                  <div className="chart-months"><span>Jul</span><span>Ago</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Des</span></div>
                </div>
              </div>
              <div className="chart-legend"><span><i className="legend-green" /> Mauzo</span><span><i className="legend-blue" /> Manunuzi</span><span><i className="legend-orange" /> Matumizi</span></div>
            </div>

            <div className="panel expense-panel">
              <div className="panel-heading"><div><h2>Matumizi ya biashara</h2><p>Muhtasari wa gharama</p></div><button className="text-button" onClick={() => setSection("expenses")}>Angalia yote</button></div>
              <ExpenseRow icon={<BriefcaseBusiness size={17} />} title="Kodi ya fremu" amount={money(0)} />
              <ExpenseRow icon={<Activity size={17} />} title="Umeme na maji" amount={money(0)} />
              <ExpenseRow icon={<Boxes size={17} />} title="Taka na usafi" amount={money(0)} />
              <ExpenseRow icon={<Truck size={17} />} title="Usafiri" amount={money(0)} />
              <div className="expense-total"><span>Jumla ya matumizi</span><strong>{money(0)}</strong></div>
            </div>
          </section>

          <section className="panel transactions-panel">
            <div className="panel-heading"><div><h2>Miamala ya hivi karibuni</h2><p>Historia ya shughuli za biashara</p></div><button className="text-button" onClick={() => setSection("reports")}>Tazama ripoti <ArrowUpRight size={15} /></button></div>
            <div className="empty-transactions"><div className="empty-box-icon"><Package size={23} /></div><strong>Bado hakuna miamala</strong><span>Mauzo, manunuzi na matumizi utakayorekodi yataonekana hapa.</span><button className="secondary-button" onClick={() => setSection("sales")}><Plus size={16} /> Anza kurekodi mauzo</button></div>
          </section>

          <footer className="page-footer"><span>© {new Date().getFullYear()} Business Management</span><span>Imetengenezwa kwa ajili ya usimamizi wa biashara</span></footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, change, icon, tone }: { title: string; value: string; change: string; icon: ReactNode; tone: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{title}</span><div className={`stat-icon ${tone}`}>{icon}</div></div><strong className="stat-value">{value}</strong><span className="stat-change">{change}</span></div>;
}

function ExpenseRow({ icon, title, amount }: { icon: React.ReactNode; title: string; amount: string }) {
  return <div className="expense-row"><div className="expense-icon">{icon}</div><span>{title}</span><strong>{amount}</strong></div>;
}

export default App;
