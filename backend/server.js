const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA_FILE = './data.json';

// Get all transactions
app.get('/transactions', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data.transactions);
});

// Add transaction
app.post('/transactions', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const newTransaction = {
        id: Date.now(),
        title: req.body.title,
        amount: parseFloat(req.body.amount),
        type: req.body.type
    };
    data.transactions.push(newTransaction);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
    res.json(newTransaction);
});

// Delete transaction
app.delete('/transactions/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    data.transactions = data.transactions.filter(t => t.id != req.params.id);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
    res.json({ message: 'Deleted successfully' });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));