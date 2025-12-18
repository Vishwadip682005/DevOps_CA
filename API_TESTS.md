## Khatabook Mini – API Test Guide

All endpoints are served from `http://localhost:8080`.

### 1. Register

**Request**

`POST /api/auth/register`

Body (JSON):

```json
{
  "name": "Test User",
  "email": "user1@example.com",
  "password": "password123"
}
```

Expected: HTTP 200 with text `User registered successfully`.

### 2. Login

**Request**

`POST /api/auth/login`

Body:

```json
{
  "email": "user1@example.com",
  "password": "password123"
}
```

Expected: HTTP 200 and JSON:

```json
{
  "token": "JWT_TOKEN_HERE"
}
```

Copy `JWT_TOKEN_HERE` for next requests.

---

### 3. Create Customer

**Request**

`POST /api/customers`

Headers:

- `Authorization: Bearer JWT_TOKEN_HERE`
- `Content-Type: application/json`

Body:

```json
{
  "name": "Ramesh",
  "phone": "9876543210"
}
```

Expected: HTTP 200 and JSON for the created customer (with `id`).

---

### 4. List Customers (with bakaya)

**Request**

`GET /api/customers`

Headers:

- `Authorization: Bearer JWT_TOKEN_HERE`

Expected: HTTP 200 and JSON array:

```json
[
  {
    "id": 1,
    "name": "Ramesh",
    "phone": "9876543210",
    "totalPaid": 0,
    "totalReceived": 0,
    "balance": 0
  }
]
```

---

### 5. Add Expense Entry for a Customer

Use the `id` from the customer above (e.g. `1`).

**Request**

`POST /api/expenses`

Headers:

- `Authorization: Bearer JWT_TOKEN_HERE`
- `Content-Type: application/json`

Body (PAID = you gave; RECEIVED = you got back):

```json
{
  "amount": 500,
  "description": "Gave goods",
  "type": "PAID",
  "customerId": 1
}
```

Expected: HTTP 200 and JSON for the created expense (with `id`).

---

### 6. List Expenses for a Customer

**Request**

`GET /api/expenses?customerId=1`

Headers:

- `Authorization: Bearer JWT_TOKEN_HERE`

Expected: HTTP 200 and array of entries for that customer.

---

### 7. Delete Expense

Use the expense `id` from step 5.

**Request**

`DELETE /api/expenses/{expenseId}?customerId=1`

Headers:

- `Authorization: Bearer JWT_TOKEN_HERE`

Expected: HTTP 204 (no content).

---

### 8. Delete Customer

Use the customer `id` (e.g. `1`).

**Request**

`DELETE /api/customers/1`

Headers:

- `Authorization: Bearer JWT_TOKEN_HERE`

Expected: HTTP 204 (no content). All that customer’s entries are also removed.


