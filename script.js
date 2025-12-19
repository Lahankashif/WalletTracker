let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateTotals();
    renderTransactions();
});

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

document.getElementById('addIncome').addEventListener('click', function () {
    openModal('income-modal');
});

document.getElementById('addExpense').addEventListener('click', function () {
    openModal('expense-modal');
});

document.getElementById('close-income').addEventListener('click', function () {
    closeModal('income-modal');
});

document.getElementById('close-expense').addEventListener('click', function () {
    closeModal('expense-modal');
});
document.getElementById('close-modal').addEventListener('click', function () {
    closeModal('split-modal');
});

document.getElementById('income-form').addEventListener('submit', function (e) {
    e.preventDefault();
    addIncome(e);
});
document.getElementById('expense-form').addEventListener('submit', function (e) {
    e.preventDefault();
    addExpense(e);
});

// Form 
function addIncome(e) {
    e.preventDefault();
    console.log('here');
    const newIncome = {
        id: Date.now(),
        type: 'income',
        source: document.getElementById('income-source').value,
        amount: parseFloat(document.getElementById('income-amount').value),
        date: document.getElementById('income-date').value
    };

    addTransaction(newIncome);

    document.getElementById('income-source').value = "";
    document.getElementById('income-amount').value= "";
    document.getElementById('income-date').value = "";}
function addExpense(e) {
    e.preventDefault();
    const newExpense = {
        id: Date.now(),
        type: 'expense',
        source: document.getElementById('expense-source').value,
        amount: parseFloat(document.getElementById('expense-amount').value),
        date: document.getElementById('expense-date').value
    };
    addTransaction(newExpense);
    document.getElementById('expense-source').value = "";
    document.getElementById('expense-amount').value= "";
    document.getElementById('expense-date').value= "";
}

function addTransaction(transaction) {
    let storedTransactions = JSON.parse(localStorage.getItem('transactions')) || [];
    storedTransactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(storedTransactions));

    transactions = storedTransactions;
    updateTotals();
    renderTransactions()
    closeModal(transaction.type === 'income' ? 'income-modal'  : 'expense-modal');
}

function updateTotals() {
    const totalIncome = transactions.filter(amount => amount.type === 'income').reduce((sum, total) => sum + total.amount, 0);
    const totalExpense = transactions.filter(amount => amount.type === 'expense').reduce((sum, total) => sum + total.amount, 0);

    document.getElementById('total-income').textContent = `${totalIncome.toFixed(2)}`;
    document.getElementById('total-expense').textContent = `${totalExpense.toFixed(2)}`;
    document.getElementById('total-balance').textContent = `${(totalIncome - totalExpense).toFixed(2)}`;
}

// Table generation
function renderTransactions(filter = 'all') {
    const table = document.getElementById('transaction-list');
    table.innerHTML = "";
    let filteredTransactions = transactions;
    if (filter !== 'all') {
        filteredTransactions = transactions.filter(t => t.type === filter);
    }
    if (filteredTransactions.length === 0) {
        document.getElementById('no-transactions').classList.remove('hidden');
        return;
    }
    document.getElementById('no-transactions').classList.add('hidden');
    filteredTransactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.className = "bg-white even:bg-gray-50";
        row.innerHTML = `
            <td class="p-3">
                <span class="inline-block px-2 py-1 rounded ${transaction.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                 ${transaction.type.toUpperCase()}
                </span>
            </td>
            <td class="p-3">${transaction.source}</td>
            <td class="p-3 font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}">
                ${transaction.amount.toFixed(2)}
            </td>
            <td class="p-3">${transaction.date}</td>
            <td class="p-3">${transaction.type === 'splitExpense' && transaction.numberOfPeople ? (transaction.amount / transaction.numberOfPeople).toFixed(2) : '-'}</td>
            <td class="p-3">${transaction.type === 'splitExpense' ? transaction.listOfPeople : '-'}</td>
            <td class="p-3">
                <button onclick="remove(${transaction.id})" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        table.appendChild(row);
    });
}
//deletion
function remove(id) {
    transactions = transactions.filter(t => t.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    updateTotals();
    renderTransactions();
}
// check box
document.getElementById('myCheckbox').addEventListener('change', function () {
    if (this.checked) {
        openModal('split-modal');

        setTimeout(() => {
            getSplitValue();
        }, 100);
    }
});
// splitting expense
function getSplitValue() {
    const expenseSource = document.getElementById('expense-source');
    const expenseName = document.getElementById('expense-name');
    const expenseAmount = document.getElementById('expense-amount');
    const expenseTotalAmount = document.getElementById('total-amount');

    if (expenseSource && expenseName && expenseAmount && expenseTotalAmount) {
        expenseName.value = expenseSource.value;
        expenseTotalAmount.value = expenseAmount.value;
    }
}

document.getElementById('calculate-split').addEventListener('click', () => {
    const numberOfPeopleInput = document.getElementById('number-of-people');
    const listOfPeopleInput = document.getElementById('list-of-people');
    const expenseTotalAmount = document.getElementById('total-amount');

    if (numberOfPeopleInput && listOfPeopleInput && expenseTotalAmount) {
        const numberOfPeople = parseInt(numberOfPeopleInput.value, 10);
        const totalAmount = parseFloat(expenseTotalAmount.value);

        if (isNaN(numberOfPeople) || numberOfPeople <= 0 || isNaN(totalAmount)) {
            console.error("Invalid number of people or total amount!");
            return;
        }
        if (numberOfPeopleInput && listOfPeopleInput) {
            const SplitExpense = {
                id: Date.now(),
                type: 'splitExpense',
                source: document.getElementById('expense-name').value,
                amount: totalAmount,
                date: document.getElementById('expense-date').value,
                numberOfPeople: numberOfPeople,
                listOfPeople: listOfPeopleInput.value
            };
            addTransaction(SplitExpense)
            closeModal('split-modal')

        } else {
            console.error("Error: 'number-of-people' or 'list-of-people' not found!");
        }
    }
    document.getElementById('expense-name').value = "";
    document.getElementById('expense-date').value = "";
    document.getElementById('number-of-people').value= "";
    document.getElementById('list-of-people').value = "";
    document.getElementById('total-amount').value=""
});

document.getElementById('filterType').addEventListener('change', function () {
    renderTransactions(this.value);
});









