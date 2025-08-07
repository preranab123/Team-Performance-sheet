// Team performance data
const teamData = [
    { name: 'Shivraj (Team Lead)', tasks: 52 },
    { name: 'Pratik', tasks: 39 },
    { name: 'Payal', tasks: 41 },
    { name: 'Kanak', tasks: 27 },
    { name: 'Ashish', tasks: 19 },
    { name: 'Namesh', tasks: 78 }
];

// Calculate total tasks for percentage calculation
const totalTasks = teamData.reduce((sum, member) => sum + member.tasks, 0);

// Populate table
function populateTable() {
    const tableBody = document.getElementById('performanceTable');
    teamData.forEach(member => {
        const percentage = ((member.tasks / totalTasks) * 100).toFixed(1);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.tasks}</td>
            <td>${percentage}%</td>
        `;
        tableBody.appendChild(row);
    });
}

// Create chart
function createChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: teamData.map(member => member.name),
            datasets: [{
                label: 'Tasks Completed',
                data: teamData.map(member => member.tasks),
                backgroundColor: 'rgba(54, 162, 235, 0.8)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Tasks'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Team Members'
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Team Performance Chart',
                    font: {
                        size: 16
                    }
                }
            }
        }
    });
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', () => {
    populateTable();
    createChart();
});
