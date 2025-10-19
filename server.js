// Budget API
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const budgetModel = require('./models/budget_schema');

const app = express();
const port = 3000;
const url = 'mongodb://127.0.0.1:27017/budget';
const Budget = budgetModel;

app.use('/', express.static('public'));
app.use(cors());
app.use(express.json());

mongoose.connect(url);

async function seedIfEmpty() {
  const count = await Budget.countDocuments();
  if (count === 0) {
    await Budget.insertMany([
      {
            "title": "Eat out",
            "budget": 25,
            "color": "#ffcd56"
        },
        {
            "title": "Grocery",
            "budget": 110,
            "color": "#ff6384"
        },
        {
            "title": "Rent",
            "budget": 275,
            "color": "#36a2eb"
        },
        {
            "title": "Loans",
            "budget": 200,
            "color": "#fd6b19"
        },
        {
            "title": "Utilities",
            "budget": 150,
            "color": "#4bc0c0"
        },
        {
            "title": "Savings",
            "budget": 200,
            "color": "#9966ff"
        },
        {
            "title": "Subscriptions",
            "budget": 125,
            "color": "#8bc34a"
        }
    ]);
  }
}
seedIfEmpty().catch(console.error());

app.get('/budget', (req, res) => {
    Budget.find({})
        .then((data) => {
            res.json(data);
        })
        .catch((err) => {
            res.status(500).json({ error: err.message });
        });
});

app.post('/budget', async (req, res) => {
    try {
        const newBudgetData = {
            title: req.body.title,
            budget: req.body.budget,
            color: req.body.color
        };
        
        const newData = await Budget.create(newBudgetData);
        
        res.status(201).json(newData);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`API served at http://localhost:${port}`);
});

// const express = require('express');
// const data = require('./budget-data.json');
// const cors = require('cors');
// const app = express();
// const port = 3000;

// app.use('/', express.static('public'));

// app.use(cors());

// app.get('/hello', (req, res) => {
//     res.send('Hello World!');
// });

// const budget = data;

// app.get('/budget', (req, res) => {
//     res.json(budget);
// });

// app.listen(port, () => {
//     console.log(`API served at http://localhost:${port}`);
// });