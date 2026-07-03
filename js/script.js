const balance = document.getElementById('balance');
const list = document.getElementById('transaction-list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const category = document.getElementById('category');
const ctx = document.getElementById('myChart').getContext('2d');

// Mengambil data dari localStorage
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];
let myChart;

// Menambahkan transaksi
function addTransaction(e) {
    e.preventDefault();
    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please fill in all fields'); // Validasi NFR
        return;
    }

    const transaction = {
        id: generateID(),
        text: text.value,
        amount: +amount.value, // Konversi string jadi angka
        category: category.value
    };

    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    updateChart();
    updateLocalStorage();

    // Reset input form
    text.value = '';
    amount.value = '';
}

// Generate ID acak untuk tiap transaksi
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Menambahkan transaksi ke daftar UI HTML
function addTransactionDOM(transaction) {
    const li = document.createElement('li');
    li.innerHTML = `
        <div class="item-info">
            <span>${transaction.text}</span>
            <span class="item-category">${transaction.category}</span>
        </div>
        <span class="item-amount">$${transaction.amount.toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">Delete</button>
    `;
    list.appendChild(li);
}

// Update Saldo Total
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    balance.innerText = `$${total}`;
}

// Menghapus Transaksi berdasarkan ID
window.removeTransaction = function(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init(); // Render ulang setelah dihapus
}

// Menyimpan data ke Local Storage API (Client-side)
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Render dan Update Pie Chart
function updateChart() {
    const categoryTotals = { Food: 0, Transport: 0, Fun: 0 };
    transactions.forEach(t => {
        categoryTotals[t.category] += Math.abs(t.amount);
    });

    if (myChart) {
        myChart.destroy(); // Hapus chart lama sebelum render ulang
    }

    myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Food', 'Transport', 'Fun'],
            datasets: [{
                data: [categoryTotals.Food, categoryTotals.Transport, categoryTotals.Fun],
                backgroundColor: ['#2ecc71', '#3498db', '#f39c12']
            }]
        }
    });
}

// Jalankan saat aplikasi pertama kali dibuka
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
    updateChart();
}

init();
form.addEventListener('submit', addTransaction);