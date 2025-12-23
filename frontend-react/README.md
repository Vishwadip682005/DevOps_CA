# Khatabook React Frontend

Modern React.js frontend for Khatabook application with Tailwind CSS styling.

## Features

- ✅ Splash Screen
- ✅ Login & Register
- ✅ Customer Management (Add, View, Delete)
- ✅ Expense Management (PAID/RECEIVED entries)
- ✅ Balance Calculation (Bakaya)
- ✅ Search Functionality
- ✅ Responsive Design
- ✅ Khatabook-style UI (Red theme)

## Tech Stack

- React 18
- React Router DOM
- Tailwind CSS
- Fetch API for backend communication

## Setup

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
REACT_APP_API_BASE=http://localhost:8080
```

3. Start development server:
```bash
npm start
```

App will run on `http://localhost:3000`

### Docker Build

1. Build Docker image:
```bash
docker build -t khatabook-frontend-react .
```

2. Run container:
```bash
docker run -d -p 8082:80 --name khatabook-frontend-react khatabook-frontend-react
```

Access at `http://localhost:8082`

### Docker Compose

Add to your `docker-compose.yml`:

```yaml
frontend-react:
  build: ./frontend-react
  ports:
    - "8082:80"
  environment:
    - REACT_APP_API_BASE=http://localhost:8080
  depends_on:
    - backend
```

## Project Structure

```
frontend-react/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/          # Page components
│   ├── context/        # React Context (Auth)
│   ├── services/       # API service functions
│   └── App.js          # Main app component
├── public/             # Static files
├── Dockerfile          # Docker build file
└── package.json        # Dependencies
```

## API Integration

All API calls are defined in `src/services/api.js` and follow the API documentation in `API_DOCUMENTATION.md`.

## Environment Variables

- `REACT_APP_API_BASE`: Backend API base URL (default: `http://localhost:8080`)

## Notes

- JWT tokens are stored in `localStorage`
- All protected routes require authentication
- CORS must be configured on backend for frontend origin

