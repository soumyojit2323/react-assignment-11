import { useMemo, useState } from 'react'
import {
  Avatar,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  ThemeProvider,
  Typography,
  createTheme,
} from '@mui/material'
import {
  AccountBalanceWalletOutlined,
  ArrowDownwardRounded,
  ArrowUpwardRounded,
  CalendarMonthOutlined,
  CheckCircleOutlineRounded,
  ChevronRightRounded,
  DashboardRounded,
  FileDownloadOutlined,
  Inventory2Outlined,
  LocalMallOutlined,
  MoreHorizRounded,
  PeopleAltOutlined,
  ShoppingBagOutlined,
  TuneRounded,
} from '@mui/icons-material'
import {
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'

const theme = createTheme({
  palette: {
    primary: { main: '#6956d8' },
    background: { default: '#f7f8fc', paper: '#ffffff' },
    text: { primary: '#202337', secondary: '#85899d' },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
})

const orders = [
  { id: 'ORD-1048', customer: 'Olivia Rhye', product: 'Everyday Tote', category: 'Accessories', date: '2026-12-13', amount: 128.00, units: 2, status: 'Completed' },
  { id: 'ORD-1047', customer: 'Phoenix Baker', product: 'Cloud Knit Sweater', category: 'Apparel', date: '2026-12-12', amount: 189.00, units: 1, status: 'Processing' },
  { id: 'ORD-1046', customer: 'Lana Steiner', product: 'Ceramic Pour-over Set', category: 'Home & Living', date: '2026-12-12', amount: 76.50, units: 1, status: 'Pending' },
  { id: 'ORD-1045', customer: 'Demi Wilkinson', product: 'Studio Headphones', category: 'Electronics', date: '2026-12-11', amount: 249.00, units: 1, status: 'Completed' },
  { id: 'ORD-1044', customer: 'Candice Wu', product: 'Linen Table Runner', category: 'Home & Living', date: '2026-12-10', amount: 54.00, units: 2, status: 'Processing' },
  { id: 'ORD-1043', customer: 'Natali Craig', product: 'Leather Card Holder', category: 'Accessories', date: '2026-12-09', amount: 48.00, units: 1, status: 'Cancelled' },
  { id: 'ORD-1042', customer: 'Drew Cano', product: 'Relaxed Oxford Shirt', category: 'Apparel', date: '2026-12-08', amount: 92.00, units: 2, status: 'Completed' },
  { id: 'ORD-1041', customer: 'Orlando Diggs', product: 'Portable Speaker Mini', category: 'Electronics', date: '2026-12-06', amount: 119.00, units: 1, status: 'Pending' },
  { id: 'ORD-1040', customer: 'Andi Lane', product: 'Ribbed Lounge Set', category: 'Apparel', date: '2026-12-04', amount: 138.00, units: 1, status: 'Completed' },
  { id: 'ORD-1039', customer: 'Kate Morrison', product: 'Amber Glass Vase', category: 'Home & Living', date: '2026-12-02', amount: 62.00, units: 1, status: 'Processing' },
  { id: 'ORD-1038', customer: 'John Doe', product: 'Canvas Weekender', category: 'Accessories', date: '2026-11-29', amount: 164.00, units: 1, status: 'Completed' },
  { id: 'ORD-1037', customer: 'Emily Smith', product: 'Wireless Desk Charger', category: 'Electronics', date: '2026-11-26', amount: 85.00, units: 1, status: 'Pending' },
  { id: 'ORD-1036', customer: 'Alex Morgan', product: 'Merino Crew Socks', category: 'Apparel', date: '2026-11-18', amount: 36.00, units: 3, status: 'Completed' },
  { id: 'ORD-1035', customer: 'Sarah Chen', product: 'Minimalist Wall Clock', category: 'Home & Living', date: '2026-11-07', amount: 112.00, units: 1, status: 'Cancelled' },
  { id: 'ORD-1034', customer: 'Jordan Lee', product: 'Classic Belt', category: 'Accessories', date: '2026-10-28', amount: 68.00, units: 1, status: 'Processing' },
  { id: 'ORD-1033', customer: 'Taylor Kim', product: 'Bluetooth Turntable', category: 'Electronics', date: '2026-10-16', amount: 329.00, units: 1, status: 'Completed' },
  { id: 'ORD-1032', customer: 'Morgan Blake', product: 'Cotton Poplin Dress', category: 'Apparel', date: '2026-09-25', amount: 148.00, units: 1, status: 'Pending' },
  { id: 'ORD-1031', customer: 'Jamie Rivera', product: 'Stoneware Dinner Set', category: 'Home & Living', date: '2026-08-18', amount: 215.00, units: 1, status: 'Completed' },
  { id: 'ORD-1030', customer: 'Riley Park', product: 'Everyday Tote', category: 'Accessories', date: '2026-07-29', amount: 64.00, units: 1, status: 'Processing' },
  { id: 'ORD-1029', customer: 'Avery Johnson', product: 'Wireless Earbuds', category: 'Electronics', date: '2026-06-16', amount: 179.00, units: 1, status: 'Completed' },
]

const statusColors = {
  Completed: { color: '#198754', background: '#e8f6ee' },
  Processing: { color: '#3977d5', background: '#eaf2ff' },
  Pending: { color: '#c87b12', background: '#fff4df' },
  Cancelled: { color: '#d44756', background: '#ffebed' },
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const todayLabel = new Date().toLocaleDateString('en-US', {
  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
}).toUpperCase()

function StatusChip({ status }) {
  const colors = statusColors[status]
  return (
    <Chip
      className="status-chip"
      label={status}
      size="small"
      sx={{ color: colors.color, backgroundColor: colors.background }}
    />
  )
}

function MetricCard({ title, value, note, icon: Icon, tone, change, direction = 'up' }) {
  return (
    <Card className="metric-card" elevation={0}>
      <CardContent>
        <div className="metric-heading">
          <Typography variant="body2" color="text.secondary">{title}</Typography>
          <span className={`metric-icon ${tone}`}><Icon fontSize="small" /></span>
        </div>
        <Typography className="metric-value" component="p">{value}</Typography>
        <div className="metric-foot">
          <span className={`metric-change ${direction}`}>
            {direction === 'up' ? <ArrowUpwardRounded /> : <ArrowDownwardRounded />}
            {change}
          </span>
          <Typography variant="caption" color="text.secondary">{note}</Typography>
        </div>
      </CardContent>
    </Card>
  )
}

function App() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [category, setCategory] = useState('All categories')
  const [status, setStatus] = useState('All statuses')
  const [showAllOrders, setShowAllOrders] = useState(false)

  const filteredOrders = useMemo(() => orders.filter((order) => (
    (!startDate || order.date >= startDate)
    && (!endDate || order.date <= endDate)
    && (category === 'All categories' || order.category === category)
    && (status === 'All statuses' || order.status === status)
  )), [startDate, endDate, category, status])

  const metrics = useMemo(() => ({
    revenue: filteredOrders.reduce((total, order) => total + order.amount, 0),
    units: filteredOrders.reduce((total, order) => total + order.units, 0),
    customers: new Set(filteredOrders.map((order) => order.customer)).size,
  }), [filteredOrders])

  const trendData = useMemo(() => {
    const monthly = new Map()
    filteredOrders.forEach((order) => {
      const month = order.date.slice(0, 7)
      const current = monthly.get(month) || { month, revenue: 0, sales: 0 }
      current.revenue += order.amount
      current.sales += order.units
      monthly.set(month, current)
    })
    return [...monthly.values()].sort((a, b) => a.month.localeCompare(b.month)).map((item) => ({
      ...item,
      label: new Date(`${item.month}-02T12:00:00`).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    }))
  }, [filteredOrders])

  const statusData = useMemo(() => (
    Object.keys(statusColors).map((name) => ({
      name,
      value: filteredOrders.filter((order) => order.status === name).length,
    })).filter((item) => item.value > 0)
  ), [filteredOrders])

  const resetFilters = () => {
    setStartDate('')
    setEndDate('')
    setCategory('All categories')
    setStatus('All statuses')
  }
  const selectLast30Days = () => {
    const end = new Date()
    const start = new Date(end)
    start.setDate(start.getDate() - 29)
    const toInputDate = (date) => {
      const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      return localDate.toISOString().slice(0, 10)
    }
    setStartDate(toInputDate(start))
    setEndDate(toInputDate(end))
  }
  return (
    <ThemeProvider theme={theme}>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark"><Inventory2Outlined /></div>
            <span>northstar<span className="brand-dot">.</span></span>
          </div>
          <div className="workspace-label">WORKSPACE</div>
          <div className="workspace-switcher">
            <Avatar className="workspace-avatar">N</Avatar>
            <div><strong>Northstar Store</strong><small>Pro plan</small></div>
            <MoreHorizRounded className="workspace-more" />
          </div>
          <nav className="sidebar-nav" aria-label="Main navigation">
            <div className="nav-item active"><DashboardRounded /><span>Overview</span></div>
            <div className="nav-item"><ShoppingBagOutlined /><span>Orders</span><span className="nav-count">20</span></div>
            <div className="nav-item"><Inventory2Outlined /><span>Products</span></div>
            <div className="nav-item"><PeopleAltOutlined /><span>Customers</span></div>
          </nav>
          <div className="sidebar-bottom">
            <div className="sidebar-help"><span className="help-mark">?</span><span>Help & support</span><ChevronRightRounded /></div>
            <div className="profile">
              <Avatar className="profile-avatar">SC</Avatar>
              <div><strong>Sam Carter</strong><small>Store owner</small></div>
              <MoreHorizRounded className="workspace-more" />
            </div>
          </div>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <div className="breadcrumb"><span>Workspace</span><ChevronRightRounded /><strong>Overview</strong></div>
            <div className="topbar-actions">
              <span className="updated"><span className="live-dot" /> Data updated just now</span>
              <Button className="export-button" variant="outlined" startIcon={<FileDownloadOutlined />} onClick={() => window.print()}>Export report</Button>
              <Avatar className="top-avatar">SC</Avatar>
            </div>
          </header>

          <div className="page-content">
            <section className="page-heading">
              <div>
                <Typography className="eyebrow">{todayLabel}</Typography>
                <Typography component="h1">Good morning, Sam <span className="wave">✦</span></Typography>
                <Typography className="page-subtitle">Here&apos;s what&apos;s happening with your store today.</Typography>
              </div>
              <Button className="date-shortcut" variant="outlined" startIcon={<CalendarMonthOutlined />} onClick={selectLast30Days}>Last 30 days</Button>
            </section>

            <section className="filter-bar" aria-label="Dashboard filters">
              <div className="filter-label"><TuneRounded /><span>Filters</span></div>
              <TextField
                className="filter-date"
                label="Start date"
                type="date"
                size="small"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                slotProps={{ inputLabel: { shrink: true }, htmlInput: { 'aria-label': 'Start date' } }}
              />
              <TextField
                className="filter-date"
                label="End date"
                type="date"
                size="small"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                slotProps={{ inputLabel: { shrink: true }, htmlInput: { 'aria-label': 'End date' } }}
              />
              <FormControl className="filter-select" size="small">
                <InputLabel id="category-filter-label">Category</InputLabel>
                <Select labelId="category-filter-label" value={category} label="Category" onChange={(event) => setCategory(event.target.value)}>
                  <MenuItem value="All categories">All categories</MenuItem>
                  {[...new Set(orders.map((order) => order.category))].sort().map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControl className="filter-select status-select" size="small">
                <InputLabel id="status-filter-label">Order status</InputLabel>
                <Select labelId="status-filter-label" value={status} label="Order status" onChange={(event) => setStatus(event.target.value)}>
                  {['All statuses', ...Object.keys(statusColors)].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
                </Select>
              </FormControl>
              <Button className="clear-button" onClick={resetFilters}>Reset</Button>
            </section>

            <section className="metric-grid" aria-label="Key performance indicators">
              <MetricCard title="Total revenue" value={money.format(metrics.revenue)} note="vs. previous period" icon={AccountBalanceWalletOutlined} tone="purple" change="+12.8%" />
              <MetricCard title="Total sales" value={metrics.units.toLocaleString()} note="items sold" icon={LocalMallOutlined} tone="mint" change="+8.2%" />
              <MetricCard title="Total orders" value={filteredOrders.length.toLocaleString()} note="orders in selected range" icon={ShoppingBagOutlined} tone="blue" change="+4.3%" />
              <MetricCard title="Total customers" value={metrics.customers.toLocaleString()} note="unique customers" icon={PeopleAltOutlined} tone="orange" change="−2.1%" direction="down" />
            </section>

            <section className="charts-grid">
              <Card className="panel trend-panel" elevation={0}>
                <CardContent>
                  <div className="panel-header">
                    <div><Typography component="h2">Revenue &amp; sales trend</Typography><Typography variant="body2" color="text.secondary">Performance over time</Typography></div>
                    <Button className="period-button" endIcon={<ChevronRightRounded />}>Monthly</Button>
                  </div>
                  <div className="chart-legend">
                    <span><i className="legend-dot revenue-dot" />Revenue</span>
                    <span><i className="legend-dot sales-dot" />Units sold</span>
                  </div>
                  <div className="trend-chart">
                    {trendData.length ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                          <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#9699aa', fontSize: 12 }} dy={12} />
                          <YAxis yAxisId="revenue" axisLine={false} tickLine={false} tick={{ fill: '#9699aa', fontSize: 11 }} tickFormatter={(value) => `$${value}`} width={48} />
                          <YAxis yAxisId="sales" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#9699aa', fontSize: 11 }} width={28} />
                          <Tooltip
                            formatter={(value, name) => [name === 'revenue' ? money.format(value) : `${value} units`, name === 'revenue' ? 'Revenue' : 'Units sold']}
                            labelStyle={{ color: '#202337', fontWeight: 600 }}
                            contentStyle={{ borderRadius: 10, border: '1px solid #ececf2', boxShadow: '0 8px 24px #24253a12' }}
                          />
                          <Line yAxisId="revenue" type="monotone" dataKey="revenue" stroke="#6956d8" strokeWidth={3} dot={{ r: 4, fill: '#fff', strokeWidth: 2, stroke: '#6956d8' }} activeDot={{ r: 6 }} />
                          <Line yAxisId="sales" type="monotone" dataKey="sales" stroke="#40b7a5" strokeWidth={2.5} dot={{ r: 3, fill: '#fff', strokeWidth: 2, stroke: '#40b7a5' }} activeDot={{ r: 5 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : <div className="empty-chart">No trend data for these filters.</div>}
                  </div>
                </CardContent>
              </Card>

              <Card className="panel status-panel" elevation={0}>
                <CardContent>
                  <div className="panel-header">
                    <div><Typography component="h2">Order status</Typography><Typography variant="body2" color="text.secondary">Status breakdown</Typography></div>
                    <MoreHorizRounded className="more-icon" />
                  </div>
                  <div className="status-chart-wrap">
                    {statusData.length ? (
                      <>
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={66} outerRadius={91} paddingAngle={4} stroke="none">
                              {statusData.map((item) => <Cell key={item.name} fill={statusColors[item.name].color} />)}
                            </Pie>
                            <Tooltip formatter={(value, name) => [`${value} orders`, name]} contentStyle={{ borderRadius: 10, border: '1px solid #ececf2' }} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="donut-center"><strong>{filteredOrders.length}</strong><span>total orders</span></div>
                      </>
                    ) : <div className="empty-chart">No orders match the selected filters.</div>}
                  </div>
                  <div className="status-legend">
                    {Object.keys(statusColors).map((name) => {
                      const count = statusData.find((item) => item.name === name)?.value || 0
                      return <div className="status-legend-item" key={name}><span className="status-name"><i style={{ backgroundColor: statusColors[name].color }} />{name}</span><strong>{count}</strong></div>
                    })}
                  </div>
                </CardContent>
              </Card>
            </section>

            <section className="panel orders-panel">
              <div className="orders-header">
                <div>
                  <div className="orders-title-line"><Typography component="h2">Recent orders</Typography><Chip className="orders-count" label={`${filteredOrders.length} orders`} size="small" /></div>
                  <Typography variant="body2" color="text.secondary">Keep track of your latest transactions.</Typography>
                </div>
                <div className="orders-actions">
                  <Button className="view-all" variant="outlined" onClick={() => setShowAllOrders(!showAllOrders)}>{showAllOrders ? 'Show recent' : 'View all orders'}</Button>
                </div>
              </div>
              <TableContainer className="orders-table-container">
                <Table className="orders-table" aria-label="Recent orders">
                  <TableHead>
                    <TableRow>
                      <TableCell>ORDER ID</TableCell>
                      <TableCell>CUSTOMER</TableCell>
                      <TableCell>PRODUCT / CATEGORY</TableCell>
                      <TableCell>DATE</TableCell>
                      <TableCell align="right">AMOUNT</TableCell>
                      <TableCell>STATUS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredOrders.slice(0, showAllOrders ? filteredOrders.length : 7).map((order) => (
                      <TableRow key={order.id} hover>
                        <TableCell className="order-id">{order.id}</TableCell>
                        <TableCell><div className="customer-cell"><Avatar className={`customer-avatar avatar-${order.customer.charCodeAt(0) % 5}`}>{order.customer.split(' ').map((part) => part[0]).join('').slice(0, 2)}</Avatar><span>{order.customer}</span></div></TableCell>
                        <TableCell><div className="product-cell"><strong>{order.product}</strong><span>{order.category}</span></div></TableCell>
                        <TableCell className="date-cell">{new Date(`${order.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</TableCell>
                        <TableCell align="right" className="amount-cell">{money.format(order.amount)}</TableCell>
                        <TableCell><StatusChip status={order.status} /></TableCell>
                      </TableRow>
                    ))}
                    {!filteredOrders.length && <TableRow><TableCell colSpan={6} className="empty-table">No orders match the selected filters. Try adjusting or resetting them.</TableCell></TableRow>}
                  </TableBody>
                </Table>
              </TableContainer>
              <div className="table-footer">
                <span>Showing <strong>{Math.min(filteredOrders.length, showAllOrders ? filteredOrders.length : 7)}</strong> of <strong>{filteredOrders.length}</strong> orders</span>
              </div>
            </section>

            <footer className="page-footer"><span>© 2026 Northstar Commerce</span><span>Made for better business <CheckCircleOutlineRounded /></span></footer>
          </div>
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
