
let transactions = [];
let settings = {
    monthlyBudget: 0,
    savingGoal: 0
};



document.addEventListener('DOMContentLoaded', () => {
    loadData();

    initializeFirstTimeUser();

    document.getElementById('transaction-date').valueAsDate = new Date();

    updateCategoryOptions();

    document.getElementById('transaction-form').addEventListener('submit', handleAddTransaction);
    document.getElementById('save-settings-btn').addEventListener('click', handleSaveSettings);
    document.getElementById('transaction-type').addEventListener('change', updateCategoryOptions);

    updateUI();
});

function initializeFirstTimeUser() {
    const isFirstTime = localStorage.getItem('financeInitialized');

    if (!isFirstTime) {
        transactions = [];
        settings = {
            monthlyBudget: 0,
            savingGoal: 0
        };

        saveTransactions();
        saveSettings();

        localStorage.setItem('financeInitialized', 'true');

        console.log('Welcome! Your finance tracker has been initialized.');
    }
}


function loadData() {
    const savedTransactions = localStorage.getItem('financeTransactions');
    const savedSettings = localStorage.getItem('financeSettings');

    if (savedTransactions) {
        transactions = JSON.parse(savedTransactions);
    }

    if (savedSettings) {
        settings = JSON.parse(savedSettings);
        document.getElementById('monthly-budget').value = settings.monthlyBudget || '';
        document.getElementById('saving-goal').value = settings.savingGoal || '';
    }
}


function saveTransactions() {
    localStorage.setItem('financeTransactions', JSON.stringify(transactions));
}


function saveSettings() {
    localStorage.setItem('financeSettings', JSON.stringify(settings));
}


function addTransaction(type, amount, category, note, date) {
    const transaction = {
        id: Date.now(), 
        type,
        amount: parseFloat(amount),
        category,
        note,
        date
    };

    transactions.unshift(transaction); 
    saveTransactions();
    updateUI();
}


function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveTransactions();
    updateUI();
}



function getTotalIncome() {
    return transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
}


function getTotalExpenses() {
    return transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
}


function getTotalSavings() {
    return transactions
        .filter(t => t.type === 'saving')
        .reduce((sum, t) => sum + t.amount, 0);
}


function getCurrentBalance() {
    const budget = settings.monthlyBudget || 0;
    return budget + getTotalIncome() - getTotalExpenses() - getTotalSavings();
}


function getCurrentMonth() {
    const now = new Date();
    return {
        month: now.getMonth(),
        year: now.getFullYear()
    };
}


function getCurrentMonthTransactions() {
    const { month, year } = getCurrentMonth();

    return transactions.filter(t => {
        const tDate = new Date(t.date);
        return tDate.getMonth() === month && tDate.getFullYear() === year;
    });
}

function getCurrentMonthIncome() {
    return getCurrentMonthTransactions()
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
}


function getCurrentMonthExpenses() {
    return getCurrentMonthTransactions()
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
}

function getCurrentMonthSavingsTransactions() {
    return getCurrentMonthTransactions()
        .filter(t => t.type === 'saving')
        .reduce((sum, t) => sum + t.amount, 0);
}


function getMonthlySavings() {
    return getCurrentMonthIncome() - getCurrentMonthExpenses() - getCurrentMonthSavingsTransactions();
}


function getMonthlyTotals() {
    const monthlyData = {};

    transactions.forEach(t => {
        const date = new Date(t.date);
        const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        if (!monthlyData[monthYear]) {
            monthlyData[monthYear] = {
                month: date.getMonth(),
                year: date.getFullYear(),
                income: 0,
                expenses: 0
            };
        }

        if (t.type === 'income') {
            monthlyData[monthYear].income += t.amount;
        } else if (t.type === 'expense') {
            monthlyData[monthYear].expenses += t.amount;
        }
    });

    return Object.values(monthlyData).sort((a, b) => {
        if (a.year !== b.year) return a.year - b.year;
        return a.month - b.month;
    });
}

function getRemainingBudget() {
    const currentExpenses = getCurrentMonthExpenses();
    return settings.monthlyBudget - currentExpenses;
}


function getSafeDailySpending() {
    const remaining = getRemainingBudget();
    const now = new Date();
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const daysLeft = lastDay - now.getDate() + 1;

    return daysLeft > 0 ? remaining / daysLeft : 0;
}


function getSavingsProgress() {
    if (settings.savingGoal === 0) return 0;
    const totalSavings = getTotalSavings();
    return Math.min((totalSavings / settings.savingGoal) * 100, 100);
}


function getWarnings() {
    const warnings = [];
    const currentExpenses = getCurrentMonthExpenses();
    const remaining = getRemainingBudget();
    const totalSavings = getTotalSavings();

    if (settings.monthlyBudget > 0 && currentExpenses > settings.monthlyBudget) {
        warnings.push({
            type: 'danger',
            message: `⚠️ You've exceeded your monthly budget by ₹${formatCurrency(Math.abs(remaining))}!`
        });
    }
    else if (settings.monthlyBudget > 0 && currentExpenses > settings.monthlyBudget * 0.8) {
        warnings.push({
            type: 'warning',
            message: `⚡ You've used ${Math.round((currentExpenses / settings.monthlyBudget) * 100)}% of your monthly budget.`
        });
    }

    if (settings.savingGoal > 0 && totalSavings < settings.savingGoal) {
        const shortfall = settings.savingGoal - totalSavings;
        warnings.push({
            type: 'warning',
            message: `💡 You're ₹${formatCurrency(shortfall)} short of your savings goal.`
        });
    }

    return warnings;
}


function updateUI() {
    renderSummaryCards();
    renderSpendingInsights();
    renderWarnings();
    renderMonthlyGraph();
    renderTransactionsList();
}


function renderSummaryCards() {
    const totalIncome = getTotalIncome();
    const totalExpenses = getTotalExpenses();
    const currentBalance = getCurrentBalance();
    const totalSavings = getTotalSavings();

    document.getElementById('total-income').textContent = `₹${formatCurrency(totalIncome)}`;
    document.getElementById('total-expenses').textContent = `₹${formatCurrency(totalExpenses)}`;
    document.getElementById('current-balance').textContent = `₹${formatCurrency(currentBalance)}`;
    document.getElementById('monthly-savings').textContent = `₹${formatCurrency(totalSavings)}`;
}


function renderSpendingInsights() {
    const remaining = getRemainingBudget();
    const dailySpending = getSafeDailySpending();
    const savingsProgress = getSavingsProgress();

    document.getElementById('remaining-budget').textContent = `₹${formatCurrency(remaining)}`;
    document.getElementById('safe-daily-spending').textContent = `₹${formatCurrency(Math.max(0, dailySpending))}`;

    const progressFill = document.getElementById('savings-progress-fill');
    const progressText = document.getElementById('savings-progress-text');

    progressFill.style.width = `${savingsProgress}%`;
    progressText.textContent = `${Math.round(savingsProgress)}%`;
}


function renderWarnings() {
    const warningsContainer = document.getElementById('warnings-container');
    const warnings = getWarnings();

    if (warnings.length === 0) {
        warningsContainer.innerHTML = '';
        return;
    }

    warningsContainer.innerHTML = warnings.map(w => `
        <div class="warning-item ${w.type}">
            ${w.message}
        </div>
    `).join('');
}


function renderMonthlyGraph() {
    const graphContainer = document.getElementById('monthly-graph');
    const monthlyData = getMonthlyTotals();

    if (monthlyData.length === 0) {
        graphContainer.innerHTML = '<p class="no-data">No expense data available yet. Start adding transactions!</p>';
        return;
    }

    const maxExpense = Math.max(...monthlyData.map(d => d.expenses));

    const bars = monthlyData.map(data => {
        const monthName = getMonthName(data.month);
        const heightPercent = maxExpense > 0 ? (data.expenses / maxExpense) * 100 : 0;

        return `
            <div class="graph-bar">
                <div class="bar" style="height: ${Math.max(heightPercent, 5)}%">
                    <span class="bar-amount">₹${formatCurrency(data.expenses)}</span>
                </div>
                <div class="bar-label">${monthName} ${data.year}</div>
            </div>
        `;
    }).join('');

    graphContainer.innerHTML = bars;
}


function renderTransactionsList() {
    const listContainer = document.getElementById('transactions-list');

    if (transactions.length === 0) {
        listContainer.innerHTML = '<p class="no-data">No transactions yet. Add your first transaction above!</p>';
        return;
    }

    const transactionItems = transactions.map(t => {
        const formattedDate = formatDate(t.date);
        let sign = '+';
        if (t.type === 'expense') sign = '-';
        else if (t.type === 'saving') sign = '💰';

        return `
            <div class="transaction-item ${t.type}">
                <div class="transaction-details">
                    <div class="transaction-header">
                        <span class="transaction-category">${formatCategory(t.category)}</span>
                        <span class="transaction-badge ${t.type}">${t.type}</span>
                    </div>
                    ${t.note ? `<div class="transaction-note">${t.note}</div>` : ''}
                    <div class="transaction-date">${formattedDate}</div>
                </div>
                <div class="transaction-amount ${t.type}">${sign}₹${formatCurrency(t.amount)}</div>
                <button class="btn btn-delete" onclick="handleDeleteTransaction(${t.id})">Delete</button>
            </div>
        `;
    }).join('');

    listContainer.innerHTML = transactionItems;
}


function handleAddTransaction(e) {
    e.preventDefault();

    const type = document.getElementById('transaction-type').value;
    const amount = document.getElementById('transaction-amount').value;
    const category = document.getElementById('transaction-category').value;
    const note = document.getElementById('transaction-note').value;
    const date = document.getElementById('transaction-date').value;

    if (!amount) {
        alert('Please enter an amount');
        return;
    }

    if (parseFloat(amount) < 0) {
        alert('❌ Negative amounts are not allowed! Please enter a positive value.');
        return;
    }

    if (parseFloat(amount) <= 0) {
        alert('Please enter a valid amount greater than zero');
        return;
    }

    if (!date) {
        alert('Please select a date');
        return;
    }

    addTransaction(type, amount, category, note, date);

    e.target.reset();
    document.getElementById('transaction-date').valueAsDate = new Date();
    updateCategoryOptions();

    showNotification('Transaction added successfully!');
}


function handleDeleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        deleteTransaction(id);
        showNotification('Transaction deleted successfully!');
    }
}


function handleSaveSettings() {
    const monthlyBudgetInput = document.getElementById('monthly-budget').value;
    const savingGoalInput = document.getElementById('saving-goal').value;

    const monthlyBudget = parseFloat(monthlyBudgetInput) || 0;
    const savingGoal = parseFloat(savingGoalInput) || 0;

    if (monthlyBudgetInput && parseFloat(monthlyBudgetInput) < 0) {
        alert('❌ Negative budget is not allowed! Please enter a positive value.');
        return;
    }

    if (savingGoalInput && parseFloat(savingGoalInput) < 0) {
        alert('❌ Negative saving goal is not allowed! Please enter a positive value.');
        return;
    }

    settings.monthlyBudget = monthlyBudget;
    settings.savingGoal = savingGoal;

    saveSettings();
    updateUI();

    showNotification('Settings saved successfully!');
}


function updateCategoryOptions() {
    const type = document.getElementById('transaction-type').value;
    const categorySelect = document.getElementById('transaction-category');

    const incomeCategories = [
        { value: 'salary', label: 'Salary' },
        { value: 'freelance', label: 'Freelance' },
        { value: 'investment', label: 'Investment' },
        { value: 'other-income', label: 'Other Income' }
    ];

    const expenseCategories = [
        { value: 'food', label: 'Food & Dining' },
        { value: 'transport', label: 'Transport' },
        { value: 'shopping', label: 'Shopping' },
        { value: 'entertainment', label: 'Entertainment' },
        { value: 'bills', label: 'Bills & Utilities' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'education', label: 'Education' },
        { value: 'other-expense', label: 'Other Expense' }
    ];

    const savingCategories = [
        { value: 'emergency-fund', label: 'Emergency Fund' },
        { value: 'retirement', label: 'Retirement' },
        { value: 'investment-saving', label: 'Investment Saving' },
        { value: 'goal-saving', label: 'Goal Saving' },
        { value: 'other-saving', label: 'Other Saving' }
    ];

    let categories = expenseCategories;
    if (type === 'income') categories = incomeCategories;
    else if (type === 'saving') categories = savingCategories;

    categorySelect.innerHTML = categories.map(cat =>
        `<option value="${cat.value}">${cat.label}</option>`
    ).join('');
}


function formatCurrency(amount) {
    return amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}


function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}


function getMonthName(monthNum) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[monthNum];
}

function formatCategory(category) {
    return category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function showNotification(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #66d9a6 0%, #4caf93 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(76, 175, 147, 0.3);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
