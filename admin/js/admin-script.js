
// Gráfico de barras
var ctxBar = document.getElementById('barChart').getContext('2d');
var barChart = new Chart(ctxBar, {
    type: 'bar',
    data: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [{
            label: 'Ventas',
            data: [1200, 1900, 3000, 500, 2000, 3000],
            backgroundColor: 'rgba(0,123,255,0.5)'
        }]
    }
});

// Gráfico de pastel
var ctxPie = document.getElementById('pieChart').getContext('2d');
var pieChart = new Chart(ctxPie, {
    type: 'pie',
    data: {
        labels: ['Internet', 'Hosting', 'Soporte'],
        datasets: [{
            data: [60, 30, 10],
            backgroundColor: [
                'rgba(255,99,132,0.7)',
                'rgba(54,162,235,0.7)',
                'rgba(255,206,86,0.7)'
            ]
        }]
    }
});
