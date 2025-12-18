const API_BASE = 'http://localhost:8080';

function showMsg(id, type, text) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!text) {
        el.innerHTML = '';
        el.className = 'text-xs mb-2';
        return;
    }
    const color = type === 'error' ? 'text-red-600 bg-red-50 border-red-200'
        : 'text-emerald-700 bg-emerald-50 border-emerald-200';
    el.className = `text-xs mb-2 border rounded px-2 py-1 ${color}`;
    el.textContent = text;
}

const token = localStorage.getItem('authToken');
const authEmail = localStorage.getItem('authEmail');

if (!token) {
    window.location.href = 'index.html';
}

const currentUserSpan = document.getElementById('current-user');
if (currentUserSpan && authEmail) {
    currentUserSpan.textContent = authEmail;
}

const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('authEmail');
        window.location.href = 'index.html';
    });
}

let selectedCustomerId = null;
let customersCache = [];

async function fetchCustomers() {
    try {
        const res = await fetch(`${API_BASE}/api/customers`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) {
            if (res.status === 401) {
                // token invalid/expired -> send back to login
                localStorage.removeItem('authToken');
                localStorage.removeItem('authEmail');
                window.location.href = 'login.html';
                return;
            }
            const text = await res.text();
            throw new Error(text || 'Failed to load customers');
        }
        const data = await res.json();
        customersCache = data;
        renderCustomers();
    } catch (err) {
        console.error(err);
        showMsg('customer-message', 'error', 'Unable to load customers.');
    }
}

function renderCustomers() {
    const container = document.getElementById('customer-list');
    container.innerHTML = '';

    if (customersCache.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-500">No customers yet. Add one above.</p>';
        return;
    }

    customersCache.forEach(c => {
        const isSelected = c.id === selectedCustomerId;
        const row = document.createElement('div');
        row.className = `border rounded px-2 py-1.5 cursor-pointer flex items-center justify-between ${
            isSelected ? 'bg-indigo-50 border-indigo-300' : 'bg-white border-slate-200 hover:bg-slate-50'
        }`;
        row.innerHTML = `
          <div>
            <div class="font-semibold text-xs text-slate-800">${c.name}</div>
            <div class="text-[11px] text-slate-500">${c.phone}</div>
            <div class="text-[11px] mt-1">
              <span class="text-emerald-700">Paid: ${c.totalPaid}</span>,
              <span class="text-blue-700">Received: ${c.totalReceived}</span>,
              <span class="${c.balance > 0 ? 'text-red-600' : 'text-emerald-700'}">
                Bakaya: ${c.balance}
              </span>
            </div>
          </div>
          <button data-id="${c.id}" class="delete-customer text-[11px] text-red-600 hover:underline ml-2">
            Delete
          </button>
        `;

        row.addEventListener('click', (e) => {
            if (e.target && e.target.classList.contains('delete-customer')) {
                return;
            }
            selectCustomer(c.id);
        });

        row.querySelector('.delete-customer').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteCustomer(c.id);
        });

        container.appendChild(row);
    });
}

async function deleteCustomer(id) {
    if (!confirm('Delete this customer and all entries?')) return;

    try {
        const res = await fetch(`${API_BASE}/api/customers/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error('Delete failed');
        showMsg('customer-message', 'success', 'Customer deleted.');
        if (selectedCustomerId === id) {
            selectedCustomerId = null;
            document.getElementById('expense-section').classList.add('hidden');
            document.getElementById('selected-customer-label').textContent =
                'Select a customer from the left to see details.';
            document.getElementById('selected-customer-summary').innerHTML = '';
        }
        await fetchCustomers();
    } catch (err) {
        console.error(err);
        showMsg('customer-message', 'error', 'Unable to delete customer.');
    }
}

async function selectCustomer(id) {
    selectedCustomerId = id;
    const customer = customersCache.find(c => c.id === id);
    if (!customer) return;

    document.getElementById('expense-section').classList.remove('hidden');
    document.getElementById('selected-customer-label').textContent =
        `${customer.name} • ${customer.phone}`;
    document.getElementById('selected-customer-summary').innerHTML =
        `<div>Paid: <span class="text-emerald-700 font-semibold">${customer.totalPaid}</span></div>
         <div>Received: <span class="text-blue-700 font-semibold">${customer.totalReceived}</span></div>
         <div>Bakaya: <span class="${customer.balance > 0 ? 'text-red-600' : 'text-emerald-700'} font-semibold">${customer.balance}</span></div>`;

    renderCustomers();
    await fetchExpenses();
}

// Add customer form
const customerForm = document.getElementById('customer-form');
if (customerForm) {
    customerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        showMsg('customer-message', null, '');

        const name = document.getElementById('customer-name').value.trim();
        const phone = document.getElementById('customer-phone').value.trim();

        try {
            const res = await fetch(`${API_BASE}/api/customers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ name, phone })
            });

            if (!res.ok) {
                const text = await res.text();
                showMsg('customer-message', 'error',
                    text || 'Unable to add customer. Phone might already exist.');
                return;
            }

            customerForm.reset();
            showMsg('customer-message', 'success', 'Customer added.');
            await fetchCustomers();
        } catch (err) {
            console.error(err);
            showMsg('customer-message', 'error', 'Unable to add customer.');
        }
    });
}

// Expenses
async function fetchExpenses() {
    if (!selectedCustomerId) return;
    try {
        const res = await fetch(`${API_BASE}/api/expenses?customerId=${selectedCustomerId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error('Failed to load expenses');
        const data = await res.json();
        renderExpenses(data);
    } catch (err) {
        console.error(err);
        showMsg('expense-message', 'error', 'Unable to load entries.');
    }
}

function renderExpenses(expenses) {
    const tbody = document.getElementById('expense-list');
    tbody.innerHTML = '';

    if (!expenses || expenses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="px-2 py-2 text-center text-slate-500">No entries yet.</td></tr>';
        return;
    }

    expenses.forEach(e => {
        const tr = document.createElement('tr');
        const createdDate = e.createdAt ? new Date(e.createdAt).toLocaleDateString() : '';
        tr.innerHTML = `
          <td class="px-2 py-1">${createdDate}</td>
          <td class="px-2 py-1 ${e.type === 'PAID' ? 'text-red-600' : 'text-emerald-700'} font-semibold">${e.type}</td>
          <td class="px-2 py-1 text-right">${e.amount}</td>
          <td class="px-2 py-1">${e.description || ''}</td>
          <td class="px-2 py-1 text-center">
            <button data-id="${e.id}" class="delete-expense text-[11px] text-red-600 hover:underline">
              Delete
            </button>
          </td>
        `;
        tr.querySelector('.delete-expense').addEventListener('click', () => {
            deleteExpense(e.id);
        });
        tbody.appendChild(tr);
    });
}

async function deleteExpense(id) {
    if (!selectedCustomerId) return;
    if (!confirm('Delete this entry?')) return;

    try {
        const res = await fetch(`${API_BASE}/api/expenses/${id}?customerId=${selectedCustomerId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error('Delete failed');
        showMsg('expense-message', 'success', 'Entry deleted.');
        await fetchCustomers();
        await fetchExpenses();
    } catch (err) {
        console.error(err);
        showMsg('expense-message', 'error', 'Unable to delete entry.');
    }
}

const expenseForm = document.getElementById('expense-form');
if (expenseForm) {
    expenseForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        showMsg('expense-message', null, '');

        if (!selectedCustomerId) {
            showMsg('expense-message', 'error', 'Select a customer first.');
            return;
        }

        const amount = parseFloat(document.getElementById('expense-amount').value);
        const type = document.getElementById('expense-type').value;
        const description = document.getElementById('expense-description').value.trim();

        try {
            const res = await fetch(`${API_BASE}/api/expenses`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    amount,
                    type,
                    description,
                    customerId: selectedCustomerId
                })
            });

            if (!res.ok) {
                const text = await res.text();
                showMsg('expense-message', 'error', text || 'Unable to add entry.');
                return;
            }

            expenseForm.reset();
            showMsg('expense-message', 'success', 'Entry added.');
            await fetchCustomers();
            await fetchExpenses();
        } catch (err) {
            console.error(err);
            showMsg('expense-message', 'error', 'Unable to add entry.');
        }
    });
}

// Initial load
fetchCustomers();


