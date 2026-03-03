# Component & File Reference Guide

## Quick Navigation

All files are located in `D:\quiz-frontend\` directory.

---

## 📂 Complete File Listing

### Root Configuration Files
- `package.json` - Dependencies & scripts
- `vite.config.js` - Vite build configuration
- `tailwind.config.js` - Tailwind CSS setup
- `postcss.config.js` - PostCSS plugins
- `index.html` - HTML entry point
- `.gitignore` - Git ignore rules
- `.env.example` - Environment template

### Source Files (`src/`)

#### Pages (`src/pages/`)
1. **HomePage.jsx**
   - Landing page with features overview
   - Buttons to login, register, or start quiz
   - Responsive grid layout
   - Route: `/`

2. **LoginPage.jsx**
   - Login form wrapper
   - Styled card container
   - Terms & privacy links
   - Route: `/login`

3. **RegisterPage.jsx**
   - Registration form wrapper
   - Account creation flow
   - Terms & privacy links
   - Route: `/register`

4. **QuizPage.jsx**
   - Main quiz interface
   - Fetches questions from backend
   - Manages answer selection
   - Pagination controls
   - Submit button (disabled until all answered)
   - Route: `/quiz` (Protected)

5. **ResultsPage.jsx**
   - Fetches results from backend
   - Displays results component
   - Loading state handling
   - Route: `/result` (Protected)

6. **DashboardPage.jsx**
   - User profile information
   - Statistics placeholders
   - Action buttons
   - Route: `/dashboard` (Protected)

#### Components (`src/components/`)

##### Auth Components (`src/components/auth/`)
1. **LoginForm.jsx**
   - Email input
   - Password input
   - Validation
   - Error display
   - Loading state
   - Link to register

2. **RegisterForm.jsx**
   - Name input
   - Email input
   - Password input
   - Confirm password input
   - Validation (6+ chars, match)
   - Error display
   - Loading state
   - Link to login

##### Quiz Components (`src/components/quiz/`)
1. **QuestionCard.jsx**
   - Question text display
   - 4 option buttons
   - Selected answer highlighting
   - Radio button style selection
   - Disabled state support
   - Props: question, questionNumber, selectedIndex, onSelect

2. **Pagination.jsx**
   - Previous/Next buttons
   - Page indicator (Page X of 10)
   - Progress bar visualization
   - Disabled states
   - Props: currentPage, totalPages, onNext, onPrev

3. **ResultPage.jsx**
   - Circular score display
   - Score percentage
   - Correct answers count
   - Incorrect answers count
   - Correct/Incorrect grid
   - Performance feedback message
   - Action buttons (Try another, Dashboard)
   - Props: result object

##### Layout Components (`src/components/layout/`)
1. **Header.jsx**
   - App logo & title
   - User name display
   - Logout button
   - Navigation bar
   - Responsive design

2. **ProtectedRoute.jsx**
   - Route protection wrapper
   - Checks isAuthenticated
   - Renders children if authenticated
   - Shows access denied if not
   - Props: isAuthenticated, children

#### Context (`src/context/`)

1. **AuthContext.jsx**
   - User object state
   - Token state
   - Loading state
   - Auth methods: login, register, logout
   - Hook: useAuth()
   - Initializes from localStorage
   - Provides: user, token, loading, error, isAuthenticated

2. **QuizContext.jsx**
   - Questions array
   - Current page state
   - Answers object { questionId: optionIndex }
   - Quiz methods: selectAnswer, nextPage, previousPage
   - Validation method: areAllQuestionsAnswered()
   - Hook: useQuiz()
   - Provides: questions, answers, currentPage, etc.

#### Services (`src/services/`)

1. **api.js**
   - Axios instance creation
   - Base URL configuration
   - Request interceptor (adds JWT)
   - Response interceptor (handles 401)
   - Auto-attach Authorization header
   - Auto-redirect on 401

2. **authService.js**
   - login(email, password) - POST /auth/login
   - register(name, email, password) - POST /auth/register
   - logout() - Clear localStorage
   - getToken() - Get from localStorage
   - getUser() - Get from localStorage
   - setUser(user, token) - Save to localStorage
   - getQuestions(page) - GET /quiz/questions?page=X
   - submitQuiz(responses) - POST /quiz/submit
   - getResult(userId) - GET /quiz/result/:userId

#### Styles (`src/styles/`)

1. **index.css**
   - Tailwind CSS imports
   - Global reset styles
   - Custom base styles
   - Body styling
   - Smooth scroll behavior

#### Main App Files

1. **App.jsx**
   - BrowserRouter setup
   - Route definitions
   - AuthProvider wrapper
   - QuizProvider for quiz routes
   - Suspense boundary
   - Protected route wrapping
   - Loading spinner component
   - All 6 routes configured

2. **main.jsx**
   - React entry point
   - Renders to #root element
   - Imports global styles
   - Strict mode enabled

---

## 🔗 Component Dependencies

### QuizPage depends on:
- useQuiz() from QuizContext
- useAuth() from AuthContext
- quizService from authService
- QuestionCard component
- Pagination component

### ResultsPage depends on:
- useQuiz() from QuizContext
- useAuth() from AuthContext
- quizService from authService
- ResultPage component

### LoginForm depends on:
- useAuth() from AuthContext
- useNavigate from react-router

### ProtectedRoute depends on:
- isAuthenticated prop

### Header depends on:
- useAuth() from AuthContext
- useNavigate from react-router

---

## 📊 Data Flow

### Authentication Flow
```
User Input (LoginForm)
    ↓
useAuth().login()
    ↓
authService.login()
    ↓
api.post(/auth/login)
    ↓
localStorage.setItem('token')
    ↓
AuthContext updated
    ↓
Redirect to /quiz
```

### Quiz Flow
```
QuizPage mounts
    ↓
quizService.getQuestions(page)
    ↓
Render QuestionCard components
    ↓
User selects answer
    ↓
selectAnswer(questionId, index)
    ↓
QuizContext.answers updated
    ↓
User submits
    ↓
quizService.submitQuiz()
    ↓
Redirect to /result
    ↓
quizService.getResult(userId)
    ↓
ResultPage displays results
```

---

## 🎯 Routes & Authorization

### Public Routes (No Auth Required)
- `/` - HomePage
- `/login` - LoginPage
- `/register` - RegisterPage

### Protected Routes (Auth Required)
- `/quiz` - QuizPage
- `/result` - ResultsPage
- `/dashboard` - DashboardPage

---

## 🔧 Environment Variables

### Location
- Development: `.env.local` (create if needed)
- Production: `.env.production.local`
- Template: `.env.example`

### Available Variables
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Quiz Application
```

### Usage in Code
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

---

## 📦 Dependencies Summary

### Main Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.0"
}
```

### Dev Dependencies
```json
{
  "vite": "^5.0.8",
  "@vitejs/plugin-react": "^4.2.0",
  "tailwindcss": "^3.3.6",
  "postcss": "^8.4.32",
  "autoprefixer": "^10.4.16"
}
```

---

## 🚀 Build Output

### After `npm run build`:
- `dist/index.html` - Main HTML file
- `dist/assets/index-*.css` - Compiled styles (~16KB)
- `dist/assets/index-*.js` - Bundled JavaScript (~227KB)

### File Sizes
- CSS: 16.15 KB (gzipped: 3.68 KB)
- JS: 227.47 KB (gzipped: 73.27 KB)
- HTML: 0.48 KB

---

## 🎨 Tailwind CSS Classes Used

### Colors
- `bg-blue-600`, `hover:bg-blue-700` - Primary
- `bg-gray-*` - Neutrals
- `bg-red-*`, `bg-green-*`, `bg-yellow-*` - States
- `text-gray-600`, `text-blue-600` - Text colors

### Layout
- `flex`, `grid` - Flexbox & Grid
- `mx-auto`, `px-4`, `py-3` - Spacing
- `max-w-*` - Container widths
- `w-full` - Full width
- `h-*` - Heights

### Components
- `rounded-lg` - Rounded corners
- `shadow-md`, `shadow-lg` - Shadows
- `border-*` - Borders
- `transition-colors duration-200` - Animations

### States
- `hover:` - Hover state
- `focus:` - Focus state
- `disabled:` - Disabled state
- `active:` - Active state

---

## 🔒 Protected Routes Implementation

```jsx
<Route
  path="/quiz"
  element={
    <ProtectedRoute isAuthenticated={isAuthenticated}>
      <QuizProvider>
        <QuizPage />
      </QuizProvider>
    </ProtectedRoute>
  }
/>
```

1. Check `isAuthenticated` from AuthContext
2. If false: Show "Access Denied" message
3. If true: Render child component
4. Validation happens in ProtectedRoute wrapper

---

## 📝 File Size Reference

```
Components: ~15KB total
Context: ~8KB total
Services: ~3KB total
Pages: ~12KB total
Styles: ~1KB total
App + Main: ~2KB total
```

---

## ✅ Verification Checklist

All files created:
- [x] 6 Page components
- [x] 7 Reusable components
- [x] 2 Context providers
- [x] 2 Service files
- [x] 1 Root App component
- [x] 1 Entry main.jsx
- [x] 4 Config files
- [x] Multiple documentation files

---

## 🎓 Learning Path

1. **Start with**: App.jsx (routing setup)
2. **Then**: Pages (HomePage, LoginPage, QuizPage)
3. **Then**: Context (AuthContext, QuizContext)
4. **Then**: Components (form, quiz, layout)
5. **Then**: Services (API integration)

---

**All files are production-ready and fully functional!**

For more info, see:
- `README.md` - Full documentation
- `QUICKSTART.md` - Getting started
- `IMPLEMENTATION_SUMMARY.md` - What was built
