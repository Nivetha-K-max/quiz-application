# Quiz Application - Production Frontend

A production-grade React frontend for the Quiz Application built with modern best practices, comprehensive error handling, and optimized performance.

## 🚀 Features

- ✅ **Secure Authentication** - JWT-based auth with automatic token validation
- ✅ **Smart Quiz Interface** - Paginated questions with answer tracking
- ✅ **Production Error Handling** - Comprehensive error boundaries and API error handling
- ✅ **Performance Optimized** - React.memo, useCallback, code splitting
- ✅ **Type Safety** - PropTypes validation for all components
- ✅ **Logging System** - Environment-aware logging (dev/prod)
- ✅ **Responsive Design** - Mobile-first, accessible UI
- ✅ **Protected Routes** - Secure navigation with auth guards

## 📦 Tech Stack

- **React 18.2** - Latest React with concurrent features
- **Vite 5.0** - Lightning-fast build tool
- **React Router v6** - Modern routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first styling
- **PropTypes** - Runtime type checking

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication forms
│   ├── layout/         # Layout components
│   └── quiz/           # Quiz-specific components
├── constants/          # App-wide constants
├── context/            # React Context providers
├── hooks/              # Custom React hooks
├── lib/                # Utilities and helpers
│   ├── config.js       # Environment configuration
│   ├── errorHandler.js # Error handling utilities
│   └── logger.js       # Logging system
├── pages/              # Page components
├── services/           # API services
└── utils/              # Helper functions
```

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update API URL in .env
VITE_API_URL=http://your-backend-url/api
```

## 🚀 Running the Application

### Development
```bash
npm run dev
```
Runs on `http://localhost:5173` with hot reload

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## 🔒 Security Features

- **Token Validation** - JWT expiry check before each request
- **Automatic Logout** - On token expiration or 401 errors
- **Protected Routes** - Auth-required pages guarded
- **XSS Protection** - React's built-in escaping
- **HTTPS Ready** - Production deployment ready

## 📊 Performance Optimizations

- **Code Splitting** - Lazy loading with React.lazy
- **Memoization** - React.memo for expensive components
- **Callback Optimization** - useCallback for event handlers
- **Bundle Optimization** - Vite's automatic chunking
- **Asset Optimization** - Minification and compression

## 🐛 Error Handling

- **API Errors** - Centralized error handling with user-friendly messages
- **Network Failures** - Timeout and retry logic
- **Token Expiry** - Automatic detection and redirect
- **Form Validation** - Client-side validation before submission
- **Logging** - Environment-aware logging system

## 📝 Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:5001/api
```

## 🧪 Code Quality

- **PropTypes** - Runtime type checking
- **ESLint Ready** - Linting configuration
- **Consistent Naming** - Clear naming conventions
- **Comments** - Documented complex logic
- **Error Boundaries** - Graceful error handling

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚢 Deployment

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### AWS S3 + CloudFront
```bash
npm run build
aws s3 sync dist/ s3://your-bucket-name
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## 🔧 Configuration

### API Endpoints
Defined in `src/constants/index.js`:
- `/auth/login` - User login
- `/auth/register` - User registration
- `/quiz/questions` - Fetch questions
- `/quiz/submit` - Submit quiz
- `/quiz/result/:userId` - Get results

### Storage Keys
- `token` - JWT authentication token
- `user` - User profile data

## 📈 Monitoring

### Logging Levels
- **ERROR** - Critical errors (always logged)
- **WARN** - Warnings (dev only)
- **INFO** - Information (dev only)
- **DEBUG** - Debug info (dev only)

### Production Logging
In production, only ERROR level logs are captured. Integrate with:
- Sentry for error tracking
- CloudWatch for AWS deployments
- LogRocket for session replay

## 🤝 Contributing

1. Follow existing code structure
2. Add PropTypes to all components
3. Use useCallback for event handlers
4. Add error handling for all API calls
5. Test in both dev and prod modes

## 📄 License

MIT

## 🆘 Troubleshooting

### CORS Errors
Ensure backend allows your frontend origin:
```javascript
app.use(cors({ origin: 'http://localhost:5173' }))
```

### Token Issues
Check browser console for token validation errors. Clear localStorage if needed:
```javascript
localStorage.clear()
```

### Build Errors
Clear cache and reinstall:
```bash
rm -rf node_modules dist
npm install
npm run build
```

---

**Built with production-grade practices by Amazon SDE standards**
