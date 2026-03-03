# Quiz Application - React Frontend

A production-level React frontend for the FSD Quiz Application built with Vite, React Router v6, Context API, and Tailwind CSS.

## Features

- ✅ **Authentication**: Login/Register with JWT token management
- ✅ **Quiz Interface**: 10 questions per page, pagination support
- ✅ **Smart Validation**: Disable submit until all questions answered
- ✅ **Real-time Results**: Instant score calculation and feedback
- ✅ **Responsive Design**: Mobile-first, Google Form style UI
- ✅ **Protected Routes**: Secure pages with authentication checks
- ✅ **State Management**: Context API for auth & quiz states
- ✅ **API Integration**: Axios with automatic JWT header injection

## Tech Stack

- **React 18.2** - UI library
- **Vite 5.0** - Fast build tool
- **React Router v6** - Client-side routing
- **Context API** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   └── RegisterForm.jsx
│   ├── quiz/
│   │   ├── QuestionCard.jsx      # Single question display
│   │   ├── Pagination.jsx         # Page navigation
│   │   └── ResultPage.jsx         # Score display
│   └── layout/
│       ├── Header.jsx             # App header with logout
│       └── ProtectedRoute.jsx     # Protected route wrapper
├── context/
│   ├── AuthContext.jsx            # Auth state & methods
│   └── QuizContext.jsx            # Quiz state & methods
├── pages/
│   ├── HomePage.jsx               # Landing page
│   ├── LoginPage.jsx              # Login page
│   ├── RegisterPage.jsx           # Registration page
│   ├── QuizPage.jsx               # Main quiz interface
│   ├── ResultsPage.jsx            # Results display
│   └── DashboardPage.jsx          # User dashboard
├── services/
│   ├── api.js                     # Axios instance
│   └── authService.js             # API calls
├── styles/
│   └── index.css                  # Global styles
├── App.jsx                        # Main app with routing
└── main.jsx                       # Entry point
```

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Base URL** (if not localhost:5000)
   - Edit `src/services/api.js` line 3:
   ```javascript
   const API_BASE_URL = 'http://your-backend-url/api'
   ```

## Running the Application

### Development Server
```bash
npm run dev
```
- Starts Vite dev server on `http://localhost:3000`
- Auto-opens browser
- Hot module reloading enabled

### Production Build
```bash
npm run build
```
- Creates optimized production bundle in `dist/` folder
- Ready for deployment

### Preview Build
```bash
npm run preview
```
- Previews the production build locally

## API Endpoints Used

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user

### Quiz
- `GET /api/quiz/questions?page=1` - Fetch 10 questions per page
- `POST /api/quiz/submit` - Submit quiz responses
- `GET /api/quiz/result/:userId` - Get quiz results

## Usage Flow

### 1. Authentication
```javascript
// Login
const { login } = useAuth()
const result = await login(email, password)
if (result.success) {
  // Redirect to quiz
}

// Register
const { register } = useAuth()
const result = await register(name, email, password)
```

### 2. Quiz Flow
```javascript
const { 
  questions, 
  currentPage, 
  answers, 
  selectAnswer,
  nextPage,
  previousPage,
  areAllQuestionsAnswered
} = useQuiz()

// Select answer
selectAnswer(questionId, optionIndex)

// Check if answerable
if (areAllQuestionsAnswered()) {
  // Enable submit button
}
```

### 3. Results
- Automatic fetch on `/result` page
- Displays: score %, correct answers, total questions
- Performance feedback based on score

## Component Documentation

### QuestionCard
Displays a single question with 4 options.
```jsx
<QuestionCard
  question={questionObj}
  questionNumber={1}
  selectedIndex={0}  // -1 if not selected
  onSelect={(index) => selectAnswer(id, index)}
  disabled={false}
/>
```

### Pagination
Navigation between quiz pages.
```jsx
<Pagination
  currentPage={1}
  totalPages={10}
  onNext={nextPage}
  onPrev={previousPage}
  disabled={false}
/>
```

### ResultPage
Final score display with analytics.
```jsx
<ResultPage 
  result={{
    correctAnswers: 8,
    totalQuestions: 10,
    attemptedQuestions: 10
  }}
/>
```

### ProtectedRoute
Guards routes that require authentication.
```jsx
<Route 
  path="/quiz"
  element={
    <ProtectedRoute isAuthenticated={true}>
      <QuizPage />
    </ProtectedRoute>
  }
/>
```

## Context Hooks

### useAuth
```javascript
const { 
  user,           // Current user object
  token,          // JWT token
  loading,        // Loading state
  error,          // Error message
  login,          // Login function
  register,       // Register function
  logout,         // Logout function
  isAuthenticated // Boolean
} = useAuth()
```

### useQuiz
```javascript
const {
  currentPage,              // Current page number
  questions,                // Array of questions
  answers,                  // Object { questionId: selectedIndex }
  selectAnswer,             // Function to select option
  getAnswer,                // Get selected option for question
  isAnswered,               // Check if question answered
  areAllQuestionsAnswered,  // All questions answered?
  nextPage,                 // Go to next page
  previousPage,             // Go to previous page
  submitted,                // Quiz submitted?
  quizResult,               // Result data
  resetQuiz                 // Reset all state
} = useQuiz()
```

## Authentication Flow

1. **Login/Register** → JWT token received → Stored in localStorage
2. **API Requests** → Axios interceptor automatically adds `Authorization: Bearer <token>`
3. **401 Response** → Token cleared, user redirected to login
4. **Logout** → Token removed, user redirected to login

## Styling

- **Tailwind CSS** for all styling
- **Responsive** design with mobile-first approach
- **Color Scheme**: Blue (#3b82f6) as primary
- **Components**: Rounded corners (rounded-lg), soft shadows
- **Features**: Hover effects, transitions, loading states

## Error Handling

- API errors displayed to user in toast-like messages
- Network failures handled gracefully
- Form validation before submission
- Protected routes prevent unauthorized access

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
# Upload dist/ folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Environment Variables

Create `.env.local` (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

Update `src/services/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router
- Lazy loading of pages (ready to implement)
- Optimized dependencies
- Vite fast bundling

## Troubleshooting

### CORS Errors
- Ensure backend allows `http://localhost:3000`
- Backend should have CORS headers:
```javascript
app.use(cors({ origin: 'http://localhost:3000' }))
```

### Token Not Being Sent
- Check localStorage for `token` key
- Verify API_BASE_URL is correct
- Check Axios interceptor in `src/services/api.js`

### Questions Not Loading
- Verify backend is running on port 5000
- Check `/api/quiz/questions?page=1` endpoint
- Look at browser Network tab for errors

## Future Enhancements

- [ ] Analytics dashboard with charts
- [ ] Quiz history and statistics
- [ ] Difficulty levels
- [ ] Time-based quizzes
- [ ] Leaderboard
- [ ] Dark mode
- [ ] Offline mode (service workers)
- [ ] Mobile app (React Native)

## License

MIT

## Support

For issues, please check:
1. Backend is running on http://localhost:5000
2. Database is connected
3. JWT secret is configured
4. CORS is enabled

---

**Built with ❤️ using React + Vite**
