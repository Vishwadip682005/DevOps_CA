# React Frontend Setup Guide

Complete guide to set up and run the React.js + Tailwind CSS frontend.

---

## 📁 Project Structure

```
frontend-react/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CustomerCard.js
│   │   ├── ExpenseCard.js
│   │   ├── SummaryCard.js
│   │   ├── AddCustomerModal.js
│   │   ├── AddExpenseModal.js
│   │   └── Header.js
│   ├── pages/               # Page components
│   │   ├── SplashScreen.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Home.js
│   │   ├── CustomerDetails.js
│   │   └── Settings.js
│   ├── context/             # React Context
│   │   └── AuthContext.js
│   ├── services/            # API service functions
│   │   └── api.js
│   ├── App.js               # Main app component
│   ├── index.js             # Entry point
│   └── index.css            # Tailwind CSS imports
├── public/
│   └── index.html
├── Dockerfile               # Docker build file
├── nginx.conf              # Nginx configuration
├── package.json            # Dependencies
└── tailwind.config.js      # Tailwind configuration
```

---

## 🚀 Local Development Setup

### Prerequisites

- Node.js 18+ installed
- Backend running on `http://localhost:8080`

### Steps

1. **Navigate to frontend-react directory:**
```bash
cd frontend-react
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```bash
echo "REACT_APP_API_BASE=http://localhost:8080" > .env
```

4. **Start development server:**
```bash
npm start
```

5. **Open browser:**
```
http://localhost:3000
```

---

## 🐳 Docker Setup

### Option 1: Build and Run Separately

1. **Build Docker image:**
```bash
cd frontend-react
docker build -t khatabook-frontend-react .
```

2. **Run container:**
```bash
docker run -d -p 8082:80 \
  -e REACT_APP_API_BASE=http://localhost:8080 \
  --name khatabook-frontend-react \
  khatabook-frontend-react
```

3. **Access app:**
```
http://localhost:8082
```

### Option 2: Use Docker Compose (All Services)

From project root:

```bash
docker-compose up --build
```

This will start:
- MySQL on port 3306 (internal)
- Backend on port 8080
- HTML Frontend on port 8081
- **React Frontend on port 8082** ← New!

Access React frontend at: `http://localhost:8082`

---

## 🎨 UI Features

### Screens Implemented

1. **Splash Screen** - Red background with logo (1.5s)
2. **Login** - Email/password form
3. **Register** - Name/email/password form
4. **Home** - Customer list with:
   - Summary cards (Total Customers, Receivable, Payable)
   - Search bar
   - Customer cards with balance
   - Floating add button
5. **Customer Details** - Shows:
   - Balance summary card
   - Filter buttons (All/PAID/RECEIVED)
   - Expense history list
   - Add entry button
6. **Settings** - Account info and logout

### Design Elements

- **Primary Color**: `#E53935` (Khatabook Red)
- **Background**: `#F5F5F5` (Light Gray)
- **Cards**: White with 12px rounded corners
- **Fonts**: Inter / Poppins
- **Responsive**: Mobile-first design

---

## 🔌 API Integration

All API calls are in `src/services/api.js`:

- `authAPI.register()` - Register user
- `authAPI.login()` - Login and get token
- `customerAPI.getAll()` - Get all customers
- `customerAPI.create()` - Add customer
- `customerAPI.delete()` - Delete customer
- `expenseAPI.getByCustomer()` - Get expenses for customer
- `expenseAPI.create()` - Add expense entry
- `expenseAPI.delete()` - Delete expense entry

See `API_DOCUMENTATION.md` for complete API details.

---

## 🔐 Authentication Flow

1. User registers → Redirects to login
2. User logs in → Gets JWT token
3. Token stored in `localStorage`
4. Protected routes check token
5. If token expired → Redirects to login

---

## 📱 Responsive Design

- Mobile-first approach
- Works on all screen sizes
- Touch-friendly buttons
- Bottom sheets for modals (mobile-style)

---

## 🛠️ Customization

### Change API Base URL

Edit `.env`:
```
REACT_APP_API_BASE=http://your-backend-url:8080
```

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  'khatabook-red': '#E53935',  // Change this
  // ...
}
```

### Add New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.js`
3. Add navigation link

---

## 🐛 Troubleshooting

### CORS Errors

Make sure backend CORS allows your frontend origin:
- Local dev: `http://localhost:3000`
- Docker: `http://localhost:8082`

### API Connection Failed

1. Check backend is running
2. Verify `REACT_APP_API_BASE` in `.env`
3. Check browser console for errors

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 📦 Production Build

### Build for Production

```bash
npm run build
```

Output in `build/` directory.

### Docker Production Build

```bash
docker build -t khatabook-frontend-react .
```

---

## 🚢 Deployment

### Deploy to Production

1. Build Docker image
2. Push to registry (Docker Hub, etc.)
3. Deploy to server/cloud
4. Set `REACT_APP_API_BASE` to production backend URL

### Kubernetes

Use the same Kubernetes manifests, but update:
- Image name: `khatabook-frontend-react`
- Port: `8082`
- Service name: `khatabook-frontend-react`

---

## ✅ Features Checklist

- [x] Splash Screen
- [x] Login/Register
- [x] Customer Management
- [x] Expense Management (PAID/RECEIVED)
- [x] Balance Calculation
- [x] Search Functionality
- [x] Filter Expenses
- [x] Delete Customer/Expense
- [x] Responsive Design
- [x] JWT Authentication
- [x] Error Handling
- [x] Loading States
- [x] Empty States

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- API Documentation: See `API_DOCUMENTATION.md`

---

**Ready to use!** 🎉

