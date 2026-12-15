import { useMemo, useState } from 'react'
import ThemeSelector from './components/ThemeSelector'
import './App.css'

const businesses = {
  gym: {
    name: 'Gym Business',
    kind: 'Fitness & wellness',
    icon: '↗',
    accent: '#6d5ce8',
    initials: 'NF',
    nav: ['Overview', 'Members', 'Check-ins', 'Trainers', 'Classes', 'Payments'],
    metrics: [
      ['Active members', '1,284', '+8.2%', '↗'],
      ['Today’s check-ins', '186', '+12 today', '⌁'],
      ['Classes today', '12', '4 starting soon', '◷'],
      ['Monthly revenue', '$42,860', '+6.4%', '$'],
    ],
    rows: [
      ['Maya Chen', 'Strength training', 'Today, 9:42 AM', 'Active'],
      ['Jordan Lee', 'Monthly membership', 'Today, 9:18 AM', 'Active'],
      ['Avery Patel', 'Personal training', 'Today, 8:56 AM', 'Due soon'],
      ['Sam Rivera', 'Yoga & mobility', 'Yesterday', 'Active'],
    ],
    rowHeaders: ['Member', 'Plan / activity', 'Last activity', 'Status'],
    activityTitle: 'Recent member activity',
    views: {
      Members: { headers: ['Member', 'Membership', 'Renewal date', 'Status'], rows: [['Maya Chen', 'All access · Monthly', 'Jul 02, 2025', 'Active'], ['Jordan Lee', 'Strength · Annual', 'Aug 18, 2025', 'Active'], ['Avery Patel', 'All access · Monthly', 'Jun 20, 2025', 'Due soon'], ['Sam Rivera', 'Off-peak · Monthly', 'Jul 11, 2025', 'Active']] },
      'Check-ins': { headers: ['Member', 'Access point', 'Check-in time', 'Status'], rows: [['Maya Chen', 'Main entrance', '9:42 AM', 'Active'], ['Jordan Lee', 'Main entrance', '9:18 AM', 'Active'], ['Avery Patel', 'Studio entrance', '8:56 AM', 'Active'], ['Sam Rivera', 'Main entrance', '8:21 AM', 'Active']] },
      Trainers: { headers: ['Trainer', 'Specialty', 'Next session', 'Status'], rows: [['Taylor Brooks', 'Strength & conditioning', '10:30 AM', 'Active'], ['Morgan Diaz', 'Yoga & mobility', '11:00 AM', 'Active'], ['Jamie Park', 'Personal training', '1:15 PM', 'Active'], ['Casey Ellis', 'Cycling', '2:00 PM', 'Active']] },
      Classes: { headers: ['Class', 'Instructor', 'Time · capacity', 'Status'], rows: [['Strength fundamentals', 'Taylor Brooks', '9:30 AM · 12 / 16', 'Active'], ['Yoga & mobility', 'Morgan Diaz', '11:00 AM · 8 / 14', 'Active'], ['Cycle express', 'Casey Ellis', '12:15 PM · 14 / 18', 'Active'], ['Core & restore', 'Jamie Park', '1:30 PM · 6 / 12', 'Active']] },
      Payments: { headers: ['Member', 'Payment type', 'Amount', 'Status'], rows: [['Maya Chen', 'Monthly membership', '$89.00', 'Active'], ['Jordan Lee', 'Annual membership', '$948.00', 'Active'], ['Avery Patel', 'Personal training', '$65.00', 'Due soon'], ['Sam Rivera', 'Monthly membership', '$69.00', 'Active']] },
    },
    pageTitles: {
      Members: ['Member directory', 'Manage memberships, profiles, and renewals.'],
      'Check-ins': ['Today’s check-ins', 'A live-looking view of member visits.'],
      Trainers: ['Trainer roster', 'Your team, availability, and specialties.'],
      Classes: ['Class schedule', 'Classes, attendance, and upcoming sessions.'],
      Payments: ['Payments', 'Membership charges and recent transactions.'],
    },
  },
  meat: {
    name: 'Meatshop Business',
    kind: 'Butcher & provisions',
    icon: '✳',
    accent: '#a64224',
    initials: 'FF',
    nav: ['Overview', 'Inventory', 'Products', 'Orders', 'Suppliers', 'Payments'],
    metrics: [
      ['Inventory value', '$18,420', '+3.1%', '$'],
      ['Orders today', '48', '12 to prepare', '⌁'],
      ['Low-stock items', '7', 'Needs attention', '!'],
      ['Weekly sales', '$12,680', '+9.7%', '↗'],
    ],
    rows: [
      ['Grass-fed ribeye', 'Beef · $28.90 / lb', '18.4 lb', 'In stock'],
      ['Free-range chicken', 'Poultry · $8.50 / lb', '4.2 lb', 'Low stock'],
      ['House-made sausages', 'Prepared · $12.00 / lb', '11.0 lb', 'In stock'],
      ['Pork shoulder', 'Pork · $9.80 / lb', '0 lb', 'Reorder'],
    ],
    rowHeaders: ['Product', 'Category / price', 'On hand', 'Status'],
    activityTitle: 'Inventory snapshot',
    views: {
      Inventory: { headers: ['Product', 'Cut / unit price', 'On hand', 'Status'], rows: [['Grass-fed ribeye', 'Beef · $28.90 / lb', '18.4 lb', 'Active'], ['Free-range chicken', 'Poultry · $8.50 / lb', '4.2 lb', 'Low stock'], ['House-made sausages', 'Prepared · $12.00 / lb', '11.0 lb', 'Active'], ['Pork shoulder', 'Pork · $9.80 / lb', '0 lb', 'Reorder']] },
      Products: { headers: ['Product', 'Category', 'Price / unit', 'Status'], rows: [['Grass-fed ribeye', 'Beef · premium cut', '$28.90 / lb', 'Active'], ['Free-range chicken', 'Poultry · whole', '$8.50 / lb', 'Active'], ['House-made sausages', 'Prepared · links', '$12.00 / lb', 'Active'], ['Pork shoulder', 'Pork · bone-in', '$9.80 / lb', 'Active']] },
      Orders: { headers: ['Order', 'Customer', 'Pickup window', 'Status'], rows: [['#1048', 'Harper Wilson', 'Today · 10:30 AM', 'Ready'], ['#1047', 'Ethan Clark', 'Today · 11:00 AM', 'Active'], ['#1046', 'Mia Thompson', 'Today · 12:15 PM', 'Due soon'], ['#1045', 'Lucas Garcia', 'Today · 1:00 PM', 'Active']] },
      Suppliers: { headers: ['Supplier', 'Category', 'Next delivery', 'Status'], rows: [['North Valley Farms', 'Beef · poultry', 'Today · 9:30 AM', 'Active'], ['Cedar Creek Meats', 'Pork · lamb', 'Jun 18, 2025', 'Active'], ['Harvest Mill', 'Dry goods', 'Jun 20, 2025', 'Active'], ['Coastal Catch Co.', 'Seafood', 'Jun 21, 2025', 'Due soon']] },
      Payments: { headers: ['Transaction', 'Method', 'Amount', 'Status'], rows: [['Order #1048', 'Card · Visa •• 2048', '$64.82', 'Active'], ['Order #1047', 'Cash', '$38.40', 'Active'], ['Order #1046', 'Card · Mastercard •• 6612', '$52.16', 'Due soon'], ['Order #1045', 'Gift card', '$28.95', 'Active']] },
    },
    pageTitles: {
      Inventory: ['Inventory', 'Track stock levels, weights, and reorder needs.'],
      Products: ['Products & cuts', 'Manage cuts, pricing, and product details.'],
      Orders: ['Order queue', 'Orders ready for preparation and pickup.'],
      Suppliers: ['Suppliers', 'Your partners, deliveries, and purchase orders.'],
      Payments: ['Payments', 'Sales totals, refunds, and payment activity.'],
    },
  },
  optics: {
    name: 'Optics Business',
    kind: 'Eye care & eyewear',
    icon: '◉',
    accent: '#08766f',
    initials: 'CO',
    nav: ['Overview', 'Appointments', 'Eye exams', 'Prescriptions', 'Frames & lenses', 'Orders'],
    metrics: [
      ['Appointments today', '24', '6 upcoming', '◷'],
      ['Exams completed', '16', 'Today', '✓'],
      ['Ready for pickup', '9', '3 new today', '⌂'],
      ['Sales this month', '$31,240', '+5.8%', '↗'],
    ],
    rows: [
      ['Olivia Martin', 'Comprehensive exam', 'Today, 10:30 AM', 'Confirmed'],
      ['Noah Williams', 'Frame fitting', 'Today, 11:15 AM', 'Checked in'],
      ['Emma Johnson', 'Prescription pickup', 'Today, 1:00 PM', 'Ready'],
      ['Liam Brown', 'Contact lens follow-up', 'Tomorrow, 9:00 AM', 'Confirmed'],
    ],
    rowHeaders: ['Client', 'Visit / order', 'Next appointment', 'Status'],
    activityTitle: 'Today at Clearview',
    views: {
      Appointments: { headers: ['Client', 'Visit type', 'Appointment', 'Status'], rows: [['Olivia Martin', 'Comprehensive exam', 'Today · 10:30 AM', 'Active'], ['Noah Williams', 'Frame fitting', 'Today · 11:15 AM', 'Active'], ['Emma Johnson', 'Prescription pickup', 'Today · 1:00 PM', 'Ready'], ['Liam Brown', 'Contact lens follow-up', 'Tomorrow · 9:00 AM', 'Active']] },
      'Eye exams': { headers: ['Client', 'Exam type', 'Provider', 'Status'], rows: [['Olivia Martin', 'Comprehensive', 'Dr. Kim · 10:30 AM', 'Active'], ['Ethan Davis', 'Contact lens', 'Dr. Kim · 9:15 AM', 'Ready'], ['Sophia Moore', 'Pediatric vision', 'Dr. Patel · 8:45 AM', 'Active'], ['Noah Williams', 'Annual exam', 'Dr. Patel · 8:30 AM', 'Active']] },
      Prescriptions: { headers: ['Client', 'Prescription', 'Updated', 'Status'], rows: [['Olivia Martin', 'OD -1.25 · OS -1.00', 'Today · 10:52 AM', 'Active'], ['Noah Williams', 'OD -2.00 · OS -1.75', 'Jun 14, 2025', 'Active'], ['Emma Johnson', 'Progressive · +1.25 ADD', 'Jun 13, 2025', 'Due soon'], ['Liam Brown', 'Daily contacts · -0.75', 'Jun 12, 2025', 'Active']] },
      'Frames & lenses': { headers: ['Product', 'Type / brand', 'On hand', 'Status'], rows: [['Arden 204', 'Frame · acetate', '6 units', 'Active'], ['Clearview Daily 30', 'Contact lens · 30 pack', '18 boxes', 'Active'], ['Nova BlueGuard', 'Lens · single vision', 'Made to order', 'Due soon'], ['Marlow 118', 'Frame · titanium', '2 units', 'Low stock']] },
      Orders: { headers: ['Order', 'Client', 'Product', 'Status'], rows: [['#CV-2081', 'Emma Johnson', 'Progressive lenses', 'Ready'], ['#CV-2080', 'Noah Williams', 'Arden 204 frames', 'Active'], ['#CV-2079', 'Olivia Martin', 'Single vision lenses', 'Due soon'], ['#CV-2078', 'Liam Brown', 'Daily contact lenses', 'Active']] },
    },
    pageTitles: {
      Appointments: ['Appointments', 'The day’s schedule and patient flow.'],
      'Eye exams': ['Eye exams', 'Exam workflow and visit summaries.'],
      Prescriptions: ['Prescriptions', 'Current prescriptions and lens details.'],
      'Frames & lenses': ['Frames & lenses', 'Browse products, stock, and fitting options.'],
      Orders: ['Orders', 'Track eyewear orders from lab to pickup.'],
    },
  },
}

const sharedScreens = ['Settings']
const styles = [
  { id: 'modern', label: 'Modern SaaS', note: 'Clear, familiar, flexible', mark: '▦' },
  { id: 'glass', label: 'Glass', note: 'Soft layers, subtle blur', mark: '◫' },
  { id: 'minimal', label: 'Minimal', note: 'Quiet, spacious, precise', mark: '—' },
  { id: 'material', label: 'Material', note: 'Elevated surfaces, depth', mark: '▱' },
  { id: 'neo', label: 'Neumorphic', note: 'Soft, sculpted controls', mark: '◒' },
  { id: 'neon', label: 'Dark / Neon', note: 'High-energy, high contrast', mark: '✳' },
  { id: 'brutal', label: 'Brutalist', note: 'Graphic, direct, bold', mark: '▰' },
]
const palettes = [
  { id: 'ocean', label: 'Ocean', color: '#315fbd' },
  { id: 'ember', label: 'Ember', color: '#bd5138' },
  { id: 'sage', label: 'Sage', color: '#34765e' },
  { id: 'violet', label: 'Violet', color: '#6d5ce8' },
]

function getContrastRatio(first, second) {
  const luminance = (color) => {
    const values = color.match(/[a-f\d]{2}/gi)?.map((part) => parseInt(part, 16) / 255)
    if (!values || values.length !== 3) return 0
    const [red, green, blue] = values.map((value) => (
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    ))
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }
  const firstLuminance = luminance(first)
  const secondLuminance = luminance(second)
  return (Math.max(firstLuminance, secondLuminance) + 0.05) / (Math.min(firstLuminance, secondLuminance) + 0.05)
}

function getAccessibleForeground(color) {
  const dark = '#151820'
  return getContrastRatio(color, '#ffffff') > getContrastRatio(color, dark) ? '#ffffff' : dark
}

function App() {
  const [businessId, setBusinessId] = useState('gym')
  const [screen, setScreen] = useState('Overview')
  const [style, setStyle] = useState('modern')
  const [palette, setPalette] = useState('ocean')
  const [mode, setMode] = useState('light')
  const [accentMode, setAccentMode] = useState('business')
  const [customAccent, setCustomAccent] = useState('#315fbd')
  const [customHex, setCustomHex] = useState('#315fbd')
  const [font, setFont] = useState('modern')
  const [radius, setRadius] = useState('soft')
  const [density, setDensity] = useState('comfortable')
  const [sidebar, setSidebar] = useState('expanded')
  const [comparison, setComparison] = useState(false)
  const [showApproval, setShowApproval] = useState(false)
  const [approver, setApprover] = useState('')
  const [approvalNotes, setApprovalNotes] = useState('')
  const [approval, setApproval] = useState(null)
  const [confirmation, setConfirmation] = useState('')

  const business = businesses[businessId]
  const accent = accentMode === 'business'
    ? business.accent
    : accentMode === 'custom'
      ? /^#[0-9a-f]{6}$/i.test(customAccent) ? customAccent : '#315fbd'
      : palettes.find((item) => item.id === palette)?.color ?? customAccent
  const panelColor = mode === 'dark' || style === 'neon' ? '#1d2230' : '#ffffff'
  const accentText = getContrastRatio(accent, panelColor) >= 4.5
    ? accent
    : mode === 'dark' || style === 'neon' ? '#ffffff' : '#20232d'
  const page = business.pageTitles?.[screen]
  const screenData = business.views?.[screen]
  const settingsRows = [
    ['Design style', styles.find((item) => item.id === style)?.label ?? style, 'This session', 'Active'],
    ['Accent strategy', accentMode === 'business' ? 'Per business' : accentMode === 'unified' ? 'One brand' : 'Custom color', business.name, 'Active'],
    ['Color mode', mode === 'light' ? 'Light' : 'Dark', 'This session', 'Active'],
    ['Density & layout', `${density} · ${sidebar} sidebar`, 'This session', 'Active'],
  ]
  const tableRows = screenData?.rows ?? (screen === 'Settings' ? settingsRows : business.rows)
  const tableHeaders = screenData?.headers ?? (screen === 'Settings' ? ['Preference', 'Current value', 'Applies to', 'Status'] : business.rowHeaders)
  const title = screen === 'Overview' ? 'Good morning, Doc Ophelia' : page?.[0] ?? screen
  const description = screen === 'Overview'
    ? `Here’s what’s happening at ${business.name} today.`
    : page?.[1] ?? 'Your shared workspace preferences and account details.'
  const selectedStyle = styles.find((item) => item.id === style)
  const selectedPalette = palettes.find((item) => item.id === palette)

  const themeTokens = useMemo(() => ({
    '--accent': accent,
    '--accent-soft': `${accent}18`,
    '--accent-border': `${accent}55`,
    '--accent-foreground': getAccessibleForeground(accent),
    '--accent-ink': accentText,
  }), [accent, accentText])

  const exportSelection = () => {
    const selection = {
      prototype: 'One Desk — Theme Showcase',
      selectedAt: new Date().toISOString(),
      business: { id: businessId, name: business.name },
      design: style,
      palette: accentMode === 'custom' ? 'custom' : palette,
      colorMode: mode,
      accentStrategy: accentMode,
      accentColor: accent,
      typography: font,
      radius,
      density,
      sidebar,
      approval,
    }
    const file = new Blob([JSON.stringify(selection, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'one-desk-theme-selection.json'
    link.click()
    URL.revokeObjectURL(url)
    setConfirmation('Theme selection exported as JSON.')
  }

  const submitApproval = (event) => {
    event.preventDefault()
    setApproval({ name: approver.trim() || 'Not provided', notes: approvalNotes.trim(), approvedAt: new Date().toISOString() })
    setShowApproval(false)
    setConfirmation(`Approval recorded for ${approver || 'the owner'} in this session.`)
  }

  return (
    <div
      className={`app-shell style-${style} mode-${mode} radius-${radius} density-${density} font-${font} sidebar-${sidebar}`}
      style={themeTokens}
      data-testid="theme-preview"
    >
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">o</div>
          <div className="brand-copy"><strong>one desk</strong><span>BUSINESS SUITE</span></div>
        </div>
        <div className="business-label">WORKSPACE</div>
        <label className="business-picker">
          <span className="business-avatar">{business.initials}</span>
          <span className="business-picker-text"><strong>{business.name}</strong><small>{business.kind}</small></span>
          <span className="picker-caret" aria-hidden="true">⌄</span>
          <select
            aria-label="Choose a business"
            value={businessId}
            onChange={(event) => { setBusinessId(event.target.value); setScreen('Overview') }}
          >
            {Object.entries(businesses).map(([id, item]) => <option key={id} value={id}>{item.name}</option>)}
          </select>
        </label>
        <div className="nav-section-label">MENU</div>
        <nav className="primary-nav">
          {business.nav.map((item, index) => (
            <button
              className={`nav-item ${screen === item ? 'active' : ''}`}
              key={item}
              type="button"
              onClick={() => setScreen(item)}
              aria-current={screen === item ? 'page' : undefined}
            >
              <span className="nav-icon" aria-hidden="true">{['⌂', '▤', '⌁', '♙', '◷', '$'][index % 6]}</span>
              <span>{item}</span>
              {item === 'Orders' && businessId !== 'gym' && <span className="nav-badge">4</span>}
            </button>
          ))}
          <div className="nav-divider" />
          {sharedScreens.map((item) => (
            <button
              className={`nav-item ${screen === item ? 'active' : ''}`}
              key={item}
              type="button"
              onClick={() => setScreen(item)}
              aria-current={screen === item ? 'page' : undefined}
            >
              <span className="nav-icon" aria-hidden="true">⚙</span><span>{item}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-icon">?</span><strong>Need a hand?</strong><small>Explore the help center</small></div>
          <button className="profile-button" type="button" aria-label="Account menu">
            <span className="profile-avatar">AM</span><span className="profile-copy"><strong>Alex Morgan</strong><small>Workspace owner</small></span><span aria-hidden="true">···</span>
          </button>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span aria-hidden="true">/</span><strong>{business.name}</strong></div>
          <div className="topbar-actions">
            <span className="preview-pill"><span /> Theme preview</span>
            <button className="icon-button" type="button" aria-label="Notifications">♧<i /></button>
            <span className="topbar-avatar" aria-hidden="true">AM</span>
          </div>
        </header>

        <div className="content-layout">
          <section className="dashboard-content" aria-labelledby="page-title">
            <div className="page-heading">
              <div><p className="eyebrow">{business.kind} <span>·</span> {new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</p><h1 id="page-title">{title}</h1><p className="page-description">{description}</p></div>
              <button className="primary-button" type="button" onClick={() => setConfirmation('This is a presentation prototype. Actions use mock data only.')}>＋ <span>{screen === 'Overview' ? 'Quick action' : `Add ${screen === 'Members' ? 'member' : screen === 'Orders' ? 'order' : 'new'}`}</span></button>
            </div>

            {screen === 'Overview' && (
              <div className="metrics-grid" aria-label={`${business.name} summary`}>
                {business.metrics.map(([label, value, trend, icon]) => (
                  <article className="metric-card surface" key={label}>
                    <div className="metric-topline"><span>{label}</span><span className="metric-icon">{icon}</span></div>
                    <strong className="metric-value">{value}</strong>
                    <span className="metric-trend">{trend}</span>
                  </article>
                ))}
              </div>
            )}

            <section className="panel surface table-panel">
              <div className="panel-heading">
                <div><h2>{screen === 'Overview' ? business.activityTitle : title}</h2><p>{screen === 'Overview' ? 'A quick look at the latest activity across your business.' : description}</p></div>
                <button className="text-button" type="button" onClick={() => setConfirmation('Showing the complete mock-data list.')}>View all <span aria-hidden="true">→</span></button>
              </div>
              <div className="table-scroll">
                <table>
                  <thead><tr>{tableHeaders.map((header) => <th key={header}>{header}</th>)}</tr></thead>
                  <tbody>{tableRows.map((row, rowIndex) => (
                    <tr key={row[0]}>
                      <td><span className={`row-avatar avatar-${rowIndex}`}>{row[0].slice(0, 1)}</span><strong>{row[0]}</strong></td>
                      <td>{row[1]}</td><td>{row[2]}</td><td><span className={`status status-${row[3].toLowerCase().replaceAll(' ', '-')}`}>{row[3]}</span></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
              <div className="table-footer"><span>Showing <strong>4</strong> of <strong>128</strong> records</span><div className="pagination"><button type="button" aria-label="Previous page" disabled>‹</button><button type="button" className="page-current" aria-label="Page 1">1</button><button type="button" aria-label="Page 2">2</button><button type="button" aria-label="Next page">›</button></div></div>
            </section>

            {screen === 'Overview' && (
              <section className="lower-grid">
                <article className="panel surface schedule-panel">
                  <div className="panel-heading"><div><h2>Today’s schedule</h2><p>Coming up across your workspace</p></div><button className="more-button" type="button" aria-label="More schedule options">···</button></div>
                  <div className="schedule-list">
                    <div className="schedule-entry"><time>09:30</time><span className="schedule-line" /><div><strong>{businessId === 'gym' ? 'Strength fundamentals' : businessId === 'meat' ? 'Morning delivery' : 'Comprehensive exam'}</strong><small>{businessId === 'gym' ? 'Studio A · 12 attendees' : businessId === 'meat' ? 'North Valley Farms · 8 items' : 'Room 2 · Olivia Martin'}</small></div></div>
                    <div className="schedule-entry"><time>11:00</time><span className="schedule-line" /><div><strong>{businessId === 'gym' ? 'Coach check-in' : businessId === 'meat' ? 'Order pickup window' : 'Frame fitting'}</strong><small>{businessId === 'gym' ? 'Team meeting · 4 trainers' : businessId === 'meat' ? '6 orders ready' : 'Noah Williams · 30 min'}</small></div></div>
                    <div className="schedule-entry"><time>13:30</time><span className="schedule-line" /><div><strong>{businessId === 'gym' ? 'Mobility & recovery' : businessId === 'meat' ? 'Afternoon prep' : 'Lab delivery'}</strong><small>{businessId === 'gym' ? 'Studio B · 8 attendees' : businessId === 'meat' ? 'Kitchen · 3 batches' : '5 orders expected'}</small></div></div>
                  </div>
                </article>
                <article className="panel surface insight-panel">
                  <div className="panel-heading"><div><h2>Business pulse</h2><p>Performance at a glance</p></div><span className="live-dot">Live</span></div>
                  <div className="chart-area" aria-label="Illustrative weekly activity chart">
                    <div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span></div>
                    <div className="chart-bars">{[38, 54, 46, 73, 62, 88, 70, 96, 80, 66, 91, 77].map((height, index) => <span key={index} style={{ '--bar-height': `${height}%` }} className={index === 7 ? 'highlight' : ''} />)}</div>
                  </div>
                  <div className="chart-legend"><span>Weekly activity</span><strong>+12.8% <span>vs last week</span></strong></div>
                </article>
              </section>
            )}

            <footer className="content-footer"><span>One Desk presentation prototype</span><span>Mock data · No backend connected</span></footer>
          </section>

          <aside className="customizer" aria-label="Theme showcase controls">
            <div className="customizer-heading">
              <div className="customizer-title"><span className="customizer-spark">✳</span><div><h2>Design studio</h2><p>Make it feel like yours</p></div></div>
              <span className="draft-badge">SESSION ONLY</span>
            </div>
            <div className="customizer-scroll">
              <ThemeSelector
                style={style} setStyle={setStyle} styles={styles}
                palette={palette} setPalette={setPalette} palettes={palettes}
                mode={mode} setMode={setMode}
                accentMode={accentMode} setAccentMode={setAccentMode}
                customAccent={customAccent} setCustomAccent={setCustomAccent}
                customHex={customHex} setCustomHex={setCustomHex}
                font={font} setFont={setFont}
                radius={radius} setRadius={setRadius}
                density={density} setDensity={setDensity}
                sidebar={sidebar} setSidebar={setSidebar}
              />
              <div className="customizer-divider" />
              <div className="compare-row"><div><strong>Compare directions</strong><small>Preview an alternate look</small></div><button className={`switch ${comparison ? 'on' : ''}`} role="switch" aria-checked={comparison} aria-label="Compare design directions" type="button" onClick={() => setComparison(!comparison)}><span /></button></div>
              {comparison && <div className="comparison-card" style={{ '--compare-accent': '#2d755f' }}><div className="comparison-head"><span>ALTERNATIVE</span><strong>Minimal · Sage</strong></div><div className="comparison-preview"><span /><span /><span /></div><div className="comparison-note">A calmer direction to compare against your current selection.</div></div>}
              <div className="selection-summary">
                <div className="summary-label">CURRENT SELECTION <span className="summary-dot" style={{ backgroundColor: accent }} /></div>
                <strong>{selectedStyle?.label} <span>·</span> {accentMode === 'business' ? `${business.name} accent` : accentMode === 'unified' ? `${selectedPalette?.label ?? 'Custom'} unified` : 'Custom accent'}</strong>
                <small>{mode === 'light' ? 'Light' : 'Dark'} mode · {font} type · {density} density</small>
              </div>
            </div>
            <div className="customizer-actions">
              <button className="secondary-button" type="button" onClick={exportSelection}>Export JSON <span aria-hidden="true">↗</span></button>
              <button className="primary-button approve-button" type="button" onClick={() => setShowApproval(true)}>{approval ? 'Approved this session' : 'Review & approve'} <span aria-hidden="true">{approval ? '✓' : '→'}</span></button>
            </div>
          </aside>
        </div>
      </main>

      {confirmation && <div className="toast" role="status"><span>✓</span>{confirmation}<button type="button" aria-label="Dismiss message" onClick={() => setConfirmation('')}>×</button></div>}
      {showApproval && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowApproval(false) }}>
          <form className="approval-modal surface" onSubmit={submitApproval} aria-labelledby="approval-title">
            <button className="modal-close" type="button" onClick={() => setShowApproval(false)} aria-label="Close approval form">×</button>
            <span className="modal-kicker">FINAL REVIEW</span><h2 id="approval-title">Ready to choose a direction?</h2>
            <p>This records the current visual direction for today’s presentation. It does not save to a server.</p>
            <div className="approval-summary"><span className="approval-swatch" style={{ backgroundColor: accent }} /><div><strong>{selectedStyle?.label} · {business.name}</strong><small>{mode} mode · {accentMode === 'business' ? 'Business accents' : accentMode === 'unified' ? 'Unified accent' : 'Custom accent'}</small></div></div>
            <label className="form-label">Approver name<input value={approver} onChange={(event) => setApprover(event.target.value)} placeholder="Owner’s name" /></label>
            <label className="form-label">Notes<textarea value={approvalNotes} onChange={(event) => setApprovalNotes(event.target.value)} placeholder="Optional feedback or changes to revisit" rows="3" /></label>
            <button className="primary-button modal-submit" type="submit">Confirm direction <span aria-hidden="true">✓</span></button>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
