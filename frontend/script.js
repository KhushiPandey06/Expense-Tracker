const API_URL = "http://localhost:3000/transactions";

async function fetchTransactions() {
    const res = await fetch(API_URL);
    const transactions = await res.json();
    const list = document.getElementById('transactionList');
    list.innerHTML = '';
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        const li = document.createElement('li');
        li.innerHTML = `${t.title} - $${t.amount} <span>[${t.type}]</span> <button onclick="deleteTransaction(${t.id})">Delete</button>`;
        list.appendChild(li);
        if(t.type === 'income') income += t.amount;
        else expense += t.amount;
    });

    document.getElementById('income').textContent = income.toFixed(2);
    document.getElementById('expense').textContent = expense.toFixed(2);
    document.getElementById('balance').textContent = (income - expense).toFixed(2);
}

async function addTransaction() {
    const title = document.getElementById('title').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if(!title || isNaN(amount)) return alert('Enter valid title and amount');

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, amount, type })
    });

    document.getElementById('title').value = '';
    document.getElementById('amount').value = '';
    fetchTransactions();
}

async function deleteTransaction(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchTransactions();
}

fetchTransactions();