const express = require('express');
const app = express();

app.use(express.json());

// Enable CORS for the grader
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-Key');
    
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

const ASSIGNED_API_KEY = "ak_nggbdd3sji4t3y1jbt2g24fg";

app.post('/analytics', (req, res) => {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== ASSIGNED_API_KEY) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const events = req.body.events || [];
    const total_events = events.length;
    const uniqueUsersSet = new Set();
    let revenue = 0;
    const userRevenueMap = {};

    events.forEach(event => {
        const user = event.user;
        const amount = Number(event.amount) || 0;

        if (user) {
            uniqueUsersSet.add(user);
        }

        if (amount > 0 && user) {
            revenue += amount;
            userRevenueMap[user] = (userRevenueMap[user] || 0) + amount;
        }
    });

    let top_user = "";
    let maxRevenue = -1;
    
    for (const [user, userTotal] of Object.entries(userRevenueMap)) {
        if (userTotal > maxRevenue) {
            maxRevenue = userTotal;
            top_user = user;
        }
    }

    return res.json({
        email: "24f2006763@ds.study.iitm.ac.in", // <-- CHANGE THIS to your real email
        total_events: total_events,
        unique_users: uniqueUsersSet.size,
        revenue: revenue,
        top_user: top_user
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));