# Administrator Panel - Frontend

A modern, responsive Administrator Panel built with React, TypeScript, and Vite. This is a frontend-only application designed to work with a backend API.

## 🚀 Features

- **Modern Tech Stack**: React 19 + TypeScript + Vite
- **UI Framework**: Material-UI (MUI) with custom dark theme
- **Routing**: React Router with protected routes
- **HTTP Client**: Axios with interceptors for authentication
- **Responsive Design**: Mobile-first, fully responsive layout
- **Dark Theme**: Custom CSS variables with modern admin dashboard styling

## 📁 Project Structure

```
src/
├── api/              # API client and endpoint functions
│   ├── axiosClient.ts    # Axios instance with interceptors
│   └── index.ts          # API endpoint exports
├── components/        # Reusable UI components
│   ├── Layout.tsx        # Main layout with sidebar
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── ProtectedRoute.tsx # Route protection component
│   └── StudentForm.tsx   # Reusable student form
├── hooks/            # Custom React hooks
│   └── useApi.ts         # API call hook
├── pages/            # Page components
│   ├── Dashboard.tsx     # Dashboard with statistics
│   ├── Students.tsx      # Students CRUD
│   ├── Lecturers.tsx     # Lecturers CRUD
│   ├── Lectures.tsx      # Lectures CRUD
│   ├── Sessions.tsx      # Sessions view
│   ├── Reports.tsx       # Attendance reports
│   ├── Settings.tsx       # System settings
│   └── Login.tsx         # Login page
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── App.tsx           # Main app component with routing
├── main.tsx          # Application entry point
├── theme.ts          # Material-UI theme configuration
├── index.css         # Global CSS with variables
└── App.css           # Component styles
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Authentication

The application uses JWT tokens stored in `localStorage`:

- **Token Key**: `token`
- **Admin Name Key**: `adminName` (optional)

All routes except `/login` are protected and require authentication.

## 📡 API Integration

### Base URL Configuration

Set the API base URL via environment variable:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

Or configure it in the Settings page.

### Placeholder Endpoints

All API endpoints are configured as placeholders. Update them in `src/api/index.ts`:

- **Auth**: `/auth/login`
- **Dashboard**: `/admin/stats`
- **Students**: `/admin/students`
- **Lecturers**: `/admin/lecturers`
- **Lectures**: `/admin/lectures`
- **Sessions**: `/admin/sessions`
- **Reports**: `/admin/reports/attendance`
- **Settings**: `/admin/settings`

### Axios Client

The axios client (`src/api/axiosClient.ts`) automatically:
- Adds JWT token to all requests
- Handles 401 errors (unauthorized)
- Sets base URL from environment variables

## 🎨 Theming

The application uses CSS variables for theming. Customize colors in `src/index.css`:

```css
:root {
  --color-primary: #6366f1;
  --color-bg-primary: #0f172a;
  --color-text-primary: #f8fafc;
  /* ... more variables */
}
```

## 📱 Pages

### Dashboard (`/dashboard`)
- Statistics cards (Students, Lecturers, Sessions, Attendance)
- Fetches data from `/admin/stats`

### Students (`/students`)
- Full CRUD operations
- Table view with add/edit/delete actions
- Modal forms for data entry

### Lecturers (`/lecturers`)
- Full CRUD operations
- Includes department field
- Table view with actions

### Lectures (`/lectures`)
- Full CRUD operations
- Fields: title, description, lecturer, date, duration, location
- Table view with actions

### Sessions (`/sessions`)
- View active and past sessions
- Filter by status (All/Active/Past)
- Displays: lecture name, date, status, attendees count

### Reports (`/reports`)
- Attendance data table
- Filters: date range, lecture
- Export to CSV/PDF

### Settings (`/settings`)
- QR code expiry time
- Token expiration
- API URL configuration

## 🔒 Protected Routes

All routes except `/login` are protected by the `ProtectedRoute` component, which:
- Checks for JWT token in localStorage
- Redirects to `/login` if not authenticated
- Renders protected content if authenticated

## 🎯 Development Guidelines

### Code Style
- Use TypeScript for all components
- Follow React best practices
- Use functional components with hooks
- Maintain consistent naming conventions

### Component Structure
- Keep components focused and reusable
- Extract shared logic into custom hooks
- Use TypeScript interfaces for props and data

### API Calls
- Use the `axiosClient` from `src/api/axiosClient.ts`
- Define API functions in `src/api/index.ts`
- Handle errors gracefully with user feedback

## 📦 Dependencies

### Core
- `react` ^19.1.1
- `react-dom` ^19.1.1
- `react-router-dom` ^7.9.5
- `axios` ^1.13.2

### UI
- `@mui/material` ^7.3.4
- `@mui/icons-material` ^7.3.4
- `@emotion/react` ^11.14.0
- `@emotion/styled` ^11.14.1

### Development
- `typescript` ~5.9.3
- `vite` ^7.1.7
- `eslint` ^9.36.0

## 🚀 Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. The `dist/` folder contains the production build

3. Serve the static files using any web server (nginx, Apache, etc.)

4. Configure the API base URL via environment variable or Settings page

## 📝 Notes

- This is a **frontend-only** application
- All API calls use placeholder endpoints
- Mock data is used when API calls fail (for UI demonstration)
- No backend logic is included
- Ready to connect to your backend API

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Maintain consistent styling
4. Add proper error handling
5. Write clean, maintainable code

---

Built with ❤️ using React, TypeScript, and Vite
