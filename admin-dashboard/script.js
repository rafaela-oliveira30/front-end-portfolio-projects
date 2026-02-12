const ctx = document.getElementById('salesChart');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [{
      label: 'Vendas',
      data: [1200, 1900, 800, 1500, 2000, 1700],
      borderWidth: 2
    }]
  },
  options: {
    responsive: true
  }
});
