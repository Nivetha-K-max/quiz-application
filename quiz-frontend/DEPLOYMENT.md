# Production Deployment Guide

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] API endpoints tested
- [ ] Error handling verified
- [ ] Build process successful
- [ ] Performance tested
- [ ] Security audit completed

## Environment Setup

### 1. Create Production Environment File

```bash
cp .env.example .env.production
```

Edit `.env.production`:
```env
VITE_API_URL=https://your-production-api.com/api
```

### 2. Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## Deployment Options

### Option 1: AWS S3 + CloudFront (Recommended)

**Step 1: Build the application**
```bash
npm run build
```

**Step 2: Create S3 bucket**
```bash
aws s3 mb s3://quiz-app-frontend
```

**Step 3: Configure bucket for static hosting**
```bash
aws s3 website s3://quiz-app-frontend --index-document index.html --error-document index.html
```

**Step 4: Upload build files**
```bash
aws s3 sync dist/ s3://quiz-app-frontend --delete
```

**Step 5: Create CloudFront distribution**
- Origin: S3 bucket
- Default root object: index.html
- Error pages: 404 → /index.html (for SPA routing)

**Step 6: Invalidate cache on updates**
```bash
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Option 2: Vercel

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel --prod
```

**Step 3: Configure environment variables in Vercel dashboard**

### Option 3: Docker + AWS ECS

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend-service:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Build and push:**
```bash
docker build -t quiz-frontend .
docker tag quiz-frontend:latest YOUR_ECR_REPO/quiz-frontend:latest
docker push YOUR_ECR_REPO/quiz-frontend:latest
```

### Option 4: Netlify

**Step 1: Create `netlify.toml`**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Step 2: Deploy**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Post-Deployment

### 1. Verify Deployment
- [ ] Application loads correctly
- [ ] API calls work
- [ ] Authentication flow works
- [ ] Quiz submission works
- [ ] All routes accessible

### 2. Configure Monitoring

**CloudWatch (AWS):**
```bash
# Set up CloudWatch alarms for:
# - 4xx errors
# - 5xx errors
# - Response time
```

**Sentry (Error Tracking):**
```javascript
// Add to src/main.jsx
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.MODE,
})
```

### 3. Performance Optimization

**Enable Compression:**
- Gzip/Brotli compression on server
- CloudFront compression enabled

**CDN Configuration:**
- Cache static assets (js, css, images)
- Set appropriate cache headers

**Security Headers:**
```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
          
      - name: Deploy to S3
        run: |
          aws s3 sync dist/ s3://quiz-app-frontend --delete
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          
      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DIST_ID }} --paths "/*"
```

## Rollback Strategy

### Quick Rollback (S3)
```bash
# List previous versions
aws s3api list-object-versions --bucket quiz-app-frontend

# Restore previous version
aws s3api copy-object --copy-source quiz-app-frontend/index.html?versionId=VERSION_ID --bucket quiz-app-frontend --key index.html
```

### Docker Rollback
```bash
# Deploy previous image version
aws ecs update-service --cluster quiz-cluster --service frontend-service --task-definition quiz-frontend:PREVIOUS_VERSION
```

## Monitoring Checklist

- [ ] Error tracking (Sentry/CloudWatch)
- [ ] Performance monitoring (Lighthouse CI)
- [ ] Uptime monitoring (Pingdom/UptimeRobot)
- [ ] Analytics (Google Analytics/Mixpanel)
- [ ] User feedback system

## Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] API keys not exposed in frontend
- [ ] CORS properly configured
- [ ] Rate limiting on API
- [ ] Input validation
- [ ] XSS protection
- [ ] CSRF protection

## Performance Targets

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90
- Bundle Size: < 500KB (gzipped)

---

**Production deployment completed successfully! 🚀**
