const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const startTime = Date.now();

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>DevOps Capstone Dashboard</title>
        <style>
            body {
                font-family: Arial;
                background: #eef2f7;
                text-align: center;
                padding: 60px;
            }
            .card {
                background: white;
                padding: 30px;
                border-radius: 15px;
                max-width: 650px;
                margin: auto;
                box-shadow: 0 4px 12px #ccc;
            }
            h1 { color: #2563eb; }
            .status { color: green; font-weight: bold; }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>DevOps Capstone Dashboard</h1>
            <h3>Node.js Web Application</h3>
            <p class="status">Application Status: Running</p>
            <p>Deployment: Docker + AWS EC2</p>
            <p>Pipeline: Jenkins CI/CD</p>
            <p>Monitoring: Prometheus + Grafana</p>
            <p>Automation: Shell Scripts + Cron</p>
        </div>
    </body>
    </html>
    `);
});

app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        uptime: Math.floor((Date.now() - startTime) / 1000),
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
});



// Jenkins automatic build test