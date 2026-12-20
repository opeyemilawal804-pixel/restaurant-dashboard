// Helper to format Naira
const fmt = n => '₦' + n.toLocaleString();

// Populate KPI cards
document.getElementById('salesValue').textContent = fmt(KPI.sales);
document.getElementById('ordersValue').textContent = KPI.orders;
document.getElementById('avgValue').textContent = fmt(KPI.avgOrder);
document.getElementById('openValue').textContent = KPI.openOrders;

// Draw weekly sales bar chart
const ctx = document.getElementById('salesChart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: weeklySales.labels,
    datasets: [{
      label: 'Sales (₦)',
      data: weeklySales.values,
      backgroundColor: 'rgba(106,13,173,0.6)'
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});

// Render live orders list
function renderOrders() {
  const list = document.getElementById('ordersList');
  list.innerHTML = '';
  liveOrders.forEach(o => {
    const li = document.createElement('li');
    li.textContent = `${o.id} – ${o.name} (${fmt(o.amount)})`;
    const btn = document.createElement('button');
    btn.textContent = o.status;
    btn.onclick = () => changeStatus(o.id);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function changeStatus(id) {
  const order = liveOrders.find(o => o.id === id);
  if (order) {
    order.status = order.status === 'New' ? 'Served' : 'New';
    renderOrders();
  }
}
renderOrders();

// Best sellers list
const bsList = document.getElementById('bestSellers');
bestSellers.forEach(item => {
  const li = document.createElement('li');
  li.textContent = `${item.name} – ${item.qty} sold`;
  bsList.appendChild(li);
});

// Table map
const map = document.getElementById('tableMap');
tables.forEach(t => {
  const div = document.createElement('div');
  div.className = `table ${t.status}`;
  div.textContent = `T${t.id}`;
  map.appendChild(div);
});