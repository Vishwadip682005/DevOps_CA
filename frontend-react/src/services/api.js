const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
  };
};

export const authAPI = {
  register: async (name, email, password) => {
    const response = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Registration failed' }));
      throw new Error(error.error || 'Registration failed');
    }
    return await response.json();
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Login failed' }));
      throw new Error(error.error || 'Invalid email or password');
    }
    return await response.json();
  },
};

export const customerAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/api/customers`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized');
      }
      throw new Error('Failed to load customers');
    }
    return await response.json();
  },

  create: async (name, phone) => {
    const response = await fetch(`${API_BASE}/api/customers`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ name, phone }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Failed to create customer' }));
      throw new Error(error.error || 'Failed to create customer');
    }
    return await response.json();
  },

  delete: async (customerId) => {
    const response = await fetch(`${API_BASE}/api/customers/${customerId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Failed to delete customer' }));
      throw new Error(error.error || 'Failed to delete customer');
    }
    return await response.json();
  },
};

export const expenseAPI = {
  getByCustomer: async (customerId) => {
    const response = await fetch(`${API_BASE}/api/expenses?customerId=${customerId}`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized');
      }
      throw new Error('Failed to load expenses');
    }
    return await response.json();
  },

  create: async (amount, description, type, customerId) => {
    const response = await fetch(`${API_BASE}/api/expenses`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ amount, description, type, customerId }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Failed to create expense' }));
      throw new Error(error.error || 'Failed to create expense');
    }
    return await response.json();
  },

  delete: async (expenseId, customerId) => {
    const response = await fetch(`${API_BASE}/api/expenses/${expenseId}?customerId=${customerId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Failed to delete expense' }));
      throw new Error(error.error || 'Failed to delete expense');
    }
    return await response.json();
  },
};

