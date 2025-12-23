# Khatabook API Documentation

Complete API documentation for building frontend applications.

---

## Table of Contents

1. [Base Information](#base-information)
2. [Authentication](#authentication)
3. [API Endpoints](#api-endpoints)
   - [Auth Endpoints](#auth-endpoints)
   - [Customer Endpoints](#customer-endpoints)
   - [Expense Endpoints](#expense-endpoints)
4. [Data Models](#data-models)
5. [Error Responses](#error-responses)
6. [Example Flows](#example-flows)

---

## Base Information

### Base URL

- **Local Development**: `http://localhost:8080`
- **Docker**: `http://localhost:8080` (backend service)
- **Kubernetes**: `http://khatabook-backend:8080` (internal service name)

### Content Type

All requests should use:
```
Content-Type: application/json
```

### Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## Authentication

### Authentication Flow

1. **Register** → Create a new user account
2. **Login** → Get JWT token
3. **Use Token** → Include token in Authorization header for protected endpoints

### Token Storage

Store the JWT token in `localStorage` or session storage:
```javascript
localStorage.setItem('authToken', token);
localStorage.setItem('userEmail', email);
```

### Token Expiration

- Default expiration: **24 hours** (86400000 milliseconds)
- After expiration, user must login again

---

## API Endpoints

---

## Auth Endpoints

### 1. Register User

Create a new user account.

**Endpoint**: `POST /api/auth/register`

**Authentication**: Not required

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Request Fields**:
- `name` (String, required): User's full name
- `email` (String, required): Unique email address
- `password` (String, required): User password (min 6 characters)

**Success Response** (200 OK):
```json
{
  "message": "User registered successfully"
}
```

**Error Responses**:
- `400 Bad Request`: Email already exists or validation failed
- `500 Internal Server Error`: Server error

**Example**:
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

### 2. Login User

Authenticate and get JWT token.

**Endpoint**: `POST /api/auth/login`

**Authentication**: Not required

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Request Fields**:
- `email` (String, required): User's email
- `password` (String, required): User's password

**Success Response** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid email or password
- `400 Bad Request`: Missing fields

**Example**:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Frontend Usage**:
```javascript
const response = await fetch('http://localhost:8080/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
const data = await response.json();
localStorage.setItem('authToken', data.token);
```

---

## Customer Endpoints

All customer endpoints require JWT authentication.

### 3. Create Customer

Add a new customer to manage.

**Endpoint**: `POST /api/customers`

**Authentication**: Required (JWT token)

**Request Body**:
```json
{
  "name": "Ramesh Kumar",
  "phone": "9876543210"
}
```

**Request Fields**:
- `name` (String, required): Customer's name
- `phone` (String, required): Customer's mobile number (unique per user)

**Success Response** (200 OK):
```json
{
  "id": 1,
  "name": "Ramesh Kumar",
  "phone": "9876543210",
  "totalPaid": 0.0,
  "totalReceived": 0.0,
  "balance": 0.0
}
```

**Response Fields**:
- `id` (Long): Customer ID
- `name` (String): Customer name
- `phone` (String): Customer phone
- `totalPaid` (Decimal): Total amount given to customer (PAID entries)
- `totalReceived` (Decimal): Total amount received from customer (RECEIVED entries)
- `balance` (Decimal): Bakaya amount (totalPaid - totalReceived)
  - Positive balance = customer owes you money
  - Negative balance = you owe customer money

**Error Responses**:
- `400 Bad Request`: Phone already exists for this user or validation failed
- `401 Unauthorized`: Invalid or missing token

**Example**:
```bash
curl -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "name": "Ramesh Kumar",
    "phone": "9876543210"
  }'
```

---

### 4. Get All Customers

Get list of all customers with their balance (bakaya).

**Endpoint**: `GET /api/customers`

**Authentication**: Required (JWT token)

**Request Parameters**: None

**Success Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "Ramesh Kumar",
    "phone": "9876543210",
    "totalPaid": 1000.0,
    "totalReceived": 400.0,
    "balance": 600.0
  },
  {
    "id": 2,
    "name": "Suresh Singh",
    "phone": "9876543211",
    "totalPaid": 500.0,
    "totalReceived": 500.0,
    "balance": 0.0
  }
]
```

**Response**: Array of customer objects with balance calculations

**Error Responses**:
- `401 Unauthorized`: Invalid or missing token
- `500 Internal Server Error`: Server error

**Example**:
```bash
curl -X GET http://localhost:8080/api/customers \
  -H "Authorization: Bearer <your-token>"
```

**Frontend Usage**:
```javascript
const response = await fetch('http://localhost:8080/api/customers', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
});
const customers = await response.json();
```

---

### 5. Delete Customer

Delete a customer and all their expense entries.

**Endpoint**: `DELETE /api/customers/{customerId}`

**Authentication**: Required (JWT token)

**URL Parameters**:
- `customerId` (Long, required): ID of customer to delete

**Success Response** (200 OK):
```json
{
  "message": "Customer deleted successfully"
}
```

**Error Responses**:
- `404 Not Found`: Customer not found or doesn't belong to user
- `401 Unauthorized`: Invalid or missing token

**Example**:
```bash
curl -X DELETE http://localhost:8080/api/customers/1 \
  -H "Authorization: Bearer <your-token>"
```

**Frontend Usage**:
```javascript
const response = await fetch(`http://localhost:8080/api/customers/${customerId}`, {
  method: 'DELETE',
  headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
});
```

---

## Expense Endpoints

All expense endpoints require JWT authentication.

### 6. Add Expense Entry

Add a new expense entry (PAID or RECEIVED) for a customer.

**Endpoint**: `POST /api/expenses`

**Authentication**: Required (JWT token)

**Request Body**:
```json
{
  "amount": 500.0,
  "description": "Gave goods on credit",
  "type": "PAID",
  "customerId": 1
}
```

**Request Fields**:
- `amount` (Decimal, required): Transaction amount (must be > 0)
- `description` (String, required): Description of the transaction
- `type` (String, required): Either `"PAID"` or `"RECEIVED"`
  - `PAID` = You gave money/goods to customer (customer owes you)
  - `RECEIVED` = Customer paid you back
- `customerId` (Long, required): ID of the customer

**Success Response** (200 OK):
```json
{
  "id": 10,
  "amount": 500.0,
  "description": "Gave goods on credit",
  "type": "PAID",
  "createdAt": "2025-12-18T14:30:00"
}
```

**Response Fields**:
- `id` (Long): Expense entry ID
- `amount` (Decimal): Transaction amount
- `description` (String): Description
- `type` (String): "PAID" or "RECEIVED"
- `createdAt` (String): ISO timestamp

**Error Responses**:
- `400 Bad Request`: Invalid customer ID, invalid type, or validation failed
- `404 Not Found`: Customer not found or doesn't belong to user
- `401 Unauthorized`: Invalid or missing token

**Example**:
```bash
curl -X POST http://localhost:8080/api/expenses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "amount": 500.0,
    "description": "Gave goods on credit",
    "type": "PAID",
    "customerId": 1
  }'
```

**Frontend Usage**:
```javascript
const response = await fetch('http://localhost:8080/api/expenses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('authToken')}`
  },
  body: JSON.stringify({
    amount: 500,
    description: 'Gave goods on credit',
    type: 'PAID',
    customerId: 1
  })
});
```

---

### 7. Get Expenses for Customer

Get all expense entries for a specific customer.

**Endpoint**: `GET /api/expenses?customerId={customerId}`

**Authentication**: Required (JWT token)

**Query Parameters**:
- `customerId` (Long, required): ID of the customer

**Success Response** (200 OK):
```json
[
  {
    "id": 10,
    "amount": 500.0,
    "description": "Gave goods on credit",
    "type": "PAID",
    "createdAt": "2025-12-18T14:30:00"
  },
  {
    "id": 11,
    "amount": 200.0,
    "description": "Customer paid back",
    "type": "RECEIVED",
    "createdAt": "2025-12-18T15:00:00"
  }
]
```

**Response**: Array of expense entries for the customer

**Error Responses**:
- `400 Bad Request`: Missing customerId parameter
- `404 Not Found`: Customer not found or doesn't belong to user
- `401 Unauthorized`: Invalid or missing token

**Example**:
```bash
curl -X GET "http://localhost:8080/api/expenses?customerId=1" \
  -H "Authorization: Bearer <your-token>"
```

**Frontend Usage**:
```javascript
const response = await fetch(`http://localhost:8080/api/expenses?customerId=${customerId}`, {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
});
const expenses = await response.json();
```

---

### 8. Delete Expense Entry

Delete a specific expense entry for a customer.

**Endpoint**: `DELETE /api/expenses/{expenseId}?customerId={customerId}`

**Authentication**: Required (JWT token)

**URL Parameters**:
- `expenseId` (Long, required): ID of expense entry to delete

**Query Parameters**:
- `customerId` (Long, required): ID of the customer (for security validation)

**Success Response** (200 OK):
```json
{
  "message": "Expense deleted successfully"
}
```

**Error Responses**:
- `400 Bad Request`: Missing customerId parameter
- `404 Not Found`: Expense or customer not found or doesn't belong to user
- `401 Unauthorized`: Invalid or missing token

**Example**:
```bash
curl -X DELETE "http://localhost:8080/api/expenses/10?customerId=1" \
  -H "Authorization: Bearer <your-token>"
```

**Frontend Usage**:
```javascript
const response = await fetch(`http://localhost:8080/api/expenses/${expenseId}?customerId=${customerId}`, {
  method: 'DELETE',
  headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` }
});
```

---

## Data Models

### User Model

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Note**: Password is never returned in API responses.

---

### Customer Model

```json
{
  "id": 1,
  "name": "Ramesh Kumar",
  "phone": "9876543210",
  "totalPaid": 1000.0,
  "totalReceived": 400.0,
  "balance": 600.0
}
```

**Fields**:
- `id`: Unique customer ID
- `name`: Customer name
- `phone`: Mobile number (unique per user)
- `totalPaid`: Sum of all PAID entries
- `totalReceived`: Sum of all RECEIVED entries
- `balance`: `totalPaid - totalReceived` (bakaya)

---

### Expense Model

```json
{
  "id": 10,
  "amount": 500.0,
  "description": "Gave goods on credit",
  "type": "PAID",
  "createdAt": "2025-12-18T14:30:00"
}
```

**Fields**:
- `id`: Unique expense entry ID
- `amount`: Transaction amount (Decimal)
- `description`: Description text
- `type`: Either `"PAID"` or `"RECEIVED"`
- `createdAt`: ISO 8601 timestamp

---

## Error Responses

### Standard Error Format

```json
{
  "error": "Error message here",
  "status": 400
}
```

### Common HTTP Status Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid request data or validation failed
- `401 Unauthorized`: Missing or invalid JWT token
- `404 Not Found`: Resource not found or doesn't belong to user
- `500 Internal Server Error`: Server error

### Example Error Responses

**400 Bad Request**:
```json
{
  "error": "Email already exists",
  "status": 400
}
```

**401 Unauthorized**:
```json
{
  "error": "Invalid or expired token",
  "status": 401
}
```

**404 Not Found**:
```json
{
  "error": "Customer not found",
  "status": 404
}
```

---

## Example Flows

### Complete User Flow

#### 1. Register and Login

```javascript
// Step 1: Register
const registerResponse = await fetch('http://localhost:8080/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  })
});

// Step 2: Login
const loginResponse = await fetch('http://localhost:8080/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});
const loginData = await loginResponse.json();
const token = loginData.token;

// Step 3: Store token
localStorage.setItem('authToken', token);
localStorage.setItem('userEmail', 'john@example.com');
```

#### 2. Manage Customers

```javascript
const token = localStorage.getItem('authToken');

// Create customer
const createCustomer = await fetch('http://localhost:8080/api/customers', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    name: 'Ramesh Kumar',
    phone: '9876543210'
  })
});
const customer = await createCustomer.json();
const customerId = customer.id;

// Get all customers with balance
const customersResponse = await fetch('http://localhost:8080/api/customers', {
  headers: { 'Authorization': `Bearer ${token}` }
});
const customers = await customersResponse.json();
```

#### 3. Manage Expenses

```javascript
const token = localStorage.getItem('authToken');
const customerId = 1;

// Add PAID entry (gave money to customer)
const addPaid = await fetch('http://localhost:8080/api/expenses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    amount: 1000,
    description: 'Gave goods on credit',
    type: 'PAID',
    customerId: customerId
  })
});

// Add RECEIVED entry (customer paid back)
const addReceived = await fetch('http://localhost:8080/api/expenses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    amount: 400,
    description: 'Customer paid back',
    type: 'RECEIVED',
    customerId: customerId
  })
});

// Get all expenses for customer
const expensesResponse = await fetch(`http://localhost:8080/api/expenses?customerId=${customerId}`, {
  headers: { 'Authorization': `Bearer ${token}` }
});
const expenses = await expensesResponse.json();

// Delete expense
const deleteExpense = await fetch(`http://localhost:8080/api/expenses/10?customerId=${customerId}`, {
  method: 'DELETE',
  headers: { 'Authorization': `Bearer ${token}` }
});
```

---

## Security Notes

1. **JWT Token**: Always include in Authorization header for protected endpoints
2. **Token Expiration**: Tokens expire after 24 hours; user must login again
3. **User Isolation**: Each user can only access their own customers and expenses
4. **CORS**: Backend allows requests from `http://localhost:8081` (Docker frontend)
5. **Password**: Never returned in API responses; stored encrypted with BCrypt

---

## Testing

See `API_TESTS.md` for detailed Postman/curl test cases.

---

## Support

For issues or questions:
1. Check error responses for specific error messages
2. Verify JWT token is valid and not expired
3. Ensure all required fields are provided
4. Check that customer belongs to logged-in user

---

**Last Updated**: December 2025

