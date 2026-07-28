const API_BASE_URL = 'http://localhost:8080/api/accounts';

// Elements
const accountsTableBody = document.getElementById('accounts-table-body');
const totalBalanceEl = document.getElementById('total-balance');
const totalAccountsEl = document.getElementById('total-accounts');
const avgBalanceEl = document.getElementById('avg-balance');

const navDashboard = document.getElementById('nav-dashboard');
const navNewAccount = document.getElementById('nav-new-account');
const btnAddAccountShortcut = document.getElementById('btn-add-account-shortcut');
const btnBackToDashboard = document.getElementById('btn-back-to-dashboard');

const sectionAccountsList = document.getElementById('section-accounts-list');
const sectionCreateAccount = document.getElementById('section-create-account');

const createAccountForm = document.getElementById('create-account-form');
const holderNameInput = document.getElementById('holderName');
const initialBalanceInput = document.getElementById('initialBalance');

// Modal Elements
const transactionModal = document.getElementById('transaction-modal');
const modalTitle = document.getElementById('modal-title');
const modalHolderName = document.getElementById('modal-holder-name');
const modalAccountId = document.getElementById('modal-account-id');
const transactionForm = document.getElementById('transaction-form');
const transactionAmountInput = document.getElementById('transaction-amount');
const modalActionType = document.getElementById('modal-action-type');
const modalTargetId = document.getElementById('modal-target-id');
const btnCloseModal = document.getElementById('btn-close-modal');

// Global Accounts State
let accounts = [];

// Event Listeners
document.addEventListener('DOMContentLoaded', fetchAccounts);
navDashboard.addEventListener('click', showDashboard);
btnBackToDashboard.addEventListener('click', showDashboard);
navNewAccount.addEventListener('click', showCreateAccountForm);
btnAddAccountShortcut.addEventListener('click', showCreateAccountForm);

createAccountForm.addEventListener('submit', handleCreateAccount);
transactionForm.addEventListener('submit', handleTransactionSubmit);
btnCloseModal.addEventListener('click', closeModal);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === transactionModal) {
        closeModal();
    }
});

// Notifications (Toast) Helper
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-circle-check';
    if (type === 'error') icon = 'fa-circle-xmark';
    
    toast.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Auto-remove toast
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Navigation Controls
function showDashboard(e) {
    if (e) e.preventDefault();
    sectionAccountsList.classList.remove('hidden');
    sectionCreateAccount.classList.add('hidden');
    navDashboard.classList.add('active');
    navNewAccount.classList.remove('active');
    fetchAccounts();
}

function showCreateAccountForm(e) {
    if (e) e.preventDefault();
    sectionAccountsList.classList.add('hidden');
    sectionCreateAccount.classList.remove('hidden');
    navDashboard.classList.remove('active');
    navNewAccount.classList.add('active');
}

// Fetch Accounts from Backend API
async function fetchAccounts() {
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) throw new Error('Failed to retrieve accounts from server');
        accounts = await response.json();
        renderAccounts();
        updateStats();
    } catch (error) {
        console.error('Error fetching accounts:', error);
        showToast(error.message, 'error');
        accountsTableBody.innerHTML = `
            <tr>
                <td colspan="4" class="loading-state" style="color: var(--danger)">
                    <i class="fa-solid fa-triangle-exclamation"></i> Error connecting to backend API. Please make sure the Spring Boot server is running on port 8080.
                </td>
            </tr>
        `;
    }
}

// Render Accounts to Table (INR Format)
function renderAccounts() {
    if (accounts.length === 0) {
        accountsTableBody.innerHTML = `
            <tr>
                <td colspan="4" class="loading-state">
                    No accounts found. Create one to get started!
                </td>
            </tr>
        `;
        return;
    }

    accountsTableBody.innerHTML = accounts.map(account => `
        <tr id="account-row-${account.id}">
            <td class="acc-id">#${account.id}</td>
            <td>${account.accountHolderName}</td>
            <td class="balance-amount">₹${account.balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td class="text-right">
                <div class="action-buttons">
                    <button class="btn btn-sm btn-deposit" onclick="openTransactionModal(${account.id}, 'deposit')">
                        <i class="fa-solid fa-circle-arrow-down"></i> Deposit
                    </button>
                    <button class="btn btn-sm btn-withdraw" onclick="openTransactionModal(${account.id}, 'withdraw')">
                        <i class="fa-solid fa-circle-arrow-up"></i> Withdraw
                    </button>
                    <button class="btn btn-sm btn-delete" onclick="handleDeleteAccount(${account.id})">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Update Stats Cards (INR Format)
function updateStats() {
    if (accounts.length === 0) {
        totalBalanceEl.textContent = '₹0.00';
        totalAccountsEl.textContent = '0';
        avgBalanceEl.textContent = '₹0.00';
        return;
    }

    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
    const totalAccounts = accounts.length;
    const avgBalance = totalBalance / totalAccounts;

    totalBalanceEl.textContent = `₹${totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    totalAccountsEl.textContent = totalAccounts;
    avgBalanceEl.textContent = `₹${avgBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Create New Account handler
async function handleCreateAccount(e) {
    e.preventDefault();
    
    const accountHolderName = holderNameInput.value.trim();
    const balance = parseFloat(initialBalanceInput.value);

    if (!accountHolderName || isNaN(balance)) {
        showToast('Please fill in valid details', 'error');
        return;
    }

    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ accountHolderName, balance })
        });

        if (!response.ok) throw new Error('Could not create account');
        
        const newAccount = await response.json();
        showToast(`Account created successfully for ${newAccount.accountHolderName}!`, 'success');
        
        // Reset form and go back to dashboard
        createAccountForm.reset();
        showDashboard();
    } catch (error) {
        console.error('Error creating account:', error);
        showToast(error.message, 'error');
    }
}

// Delete Account handler
async function handleDeleteAccount(id) {
    if (!confirm('Are you sure you want to delete this account?')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete account');
        
        showToast('Account deleted successfully!', 'success');
        fetchAccounts();
    } catch (error) {
        console.error('Error deleting account:', error);
        showToast(error.message, 'error');
    }
}

// Open Deposit/Withdraw Modal
function openTransactionModal(id, type) {
    const account = accounts.find(acc => acc.id === id);
    if (!account) return;

    modalTargetId.value = id;
    modalActionType.value = type;
    modalHolderName.textContent = account.accountHolderName;
    modalAccountId.textContent = `#${account.id}`;
    
    if (type === 'deposit') {
        modalTitle.textContent = 'Deposit Funds';
        document.getElementById('btn-submit-transaction').className = 'btn btn-primary btn-block';
        document.getElementById('btn-submit-transaction').innerHTML = '<i class="fa-solid fa-circle-arrow-down"></i> Deposit';
    } else {
        modalTitle.textContent = 'Withdraw Funds';
        document.getElementById('btn-submit-transaction').className = 'btn btn-withdraw btn-block';
        document.getElementById('btn-submit-transaction').innerHTML = '<i class="fa-solid fa-circle-arrow-up"></i> Withdraw';
    }

    transactionAmountInput.value = '';
    transactionModal.classList.remove('hidden');
}

// Close Modal
function closeModal() {
    transactionModal.classList.add('hidden');
}

// Handle Deposit / Withdraw API Call
async function handleTransactionSubmit(e) {
    e.preventDefault();

    const id = modalTargetId.value;
    const type = modalActionType.value;
    const amount = parseFloat(transactionAmountInput.value);

    if (isNaN(amount) || amount <= 0) {
        showToast('Please enter a valid amount', 'error');
        return;
    }

    // Backend expects body format like: { "amount": 100 }
    try {
        const response = await fetch(`${API_BASE_URL}/${id}/${type}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || `Failed to perform ${type}`);
        }

        const updatedAccount = await response.json();
        showToast(`Successfully ${type === 'deposit' ? 'deposited' : 'withdrew'} ₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'success');
        
        closeModal();
        fetchAccounts();
    } catch (error) {
        console.error(`Error performing ${type}:`, error);
        showToast(error.message, 'error');
    }
}
