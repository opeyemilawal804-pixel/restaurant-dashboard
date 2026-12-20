// KPI values
const KPI = {
  sales: 1250000,
  orders: 342,
  avgOrder: 3650,
  openOrders: 27
};

// Weekly sales data (last 7 days)
const weeklySales = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  values: [200000, 150000, 180000, 220000, 260000, 300000, 250000]
};

// Live orders list
let liveOrders = [
  { id: 101, name: 'Jollof Rice', amount: 2500, status: 'New' },
  { id: 102, name: 'Pepper Soup', amount: 3000, status: 'New' },
  { id: 103, name: 'Suya Plate', amount: 4000, status: 'New' }
];

// Best sellers
const bestSellers = [
  { name: 'Egusi Soup', qty: 120 },
  { name: 'Fried Plantain', qty: 98 },
  { name: 'Grilled Fish', qty: 85 }
];

// Table map – each table has id and status (busy, free, reserved)
const tables = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  status: i % 4 === 0 ? 'busy' : i % 5 === 0 ? 'reserved' : 'free'
}));