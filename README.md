# Cyber Intel IQ - Certificate Verification Platform

A production-grade Next.js 14+ application for cybersecurity certificate verification, built with TypeScript, Tailwind CSS, and a Dark Cyber + Education theme.

## 🚀 Features

- **Secure Certificate Verification**: Advanced encryption and security protocols
- **Instant Results**: High-performance infrastructure with sub-second response times
- **Global Recognition**: Internationally recognized verification system
- **Privacy Protection**: GDPR-compliant data handling
- **Enterprise Ready**: Scalable solutions for organizations of all sizes
- **Accessibility**: WCAG AA compliant with keyboard navigation
- **Performance**: Lighthouse scores >= 90 for performance/SEO/accessibility

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with CSS variables
- **Animations**: Framer Motion
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis/Upstash for rate limiting
- **Authentication**: NextAuth.js
- **Monitoring**: Sentry for error tracking
- **Testing**: Jest, Playwright, axe-core

## 📁 Project Structure

```
ciiq/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── blog/              # Blog pages
│   ├── about/             # About page
│   ├── verify/            # Certificate verification
│   ├── contact/           # Contact page
│   ├── privacy/           # Privacy policy
│   └── terms/             # Terms of service
├── components/             # Reusable components
│   ├── ui/                # Base UI components
│   ├── layout/            # Layout components
│   └── sections/          # Page sections
├── lib/                   # Utility functions
├── prisma/                # Database schema and migrations
├── public/                # Static assets
└── tests/                 # Test files
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Redis (optional, for rate limiting)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/ciiq.git
   cd ciiq
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/ciiq_db"
   NEXTAUTH_SECRET="your-secret-key"
   REDIS_URL="redis://localhost:6379"
   ```

4. **Set up the database**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run E2E tests with Playwright
- `npm run test:a11y` - Run accessibility tests
- `npm run db:push` - Push database schema
- `npm run db:seed` - Seed database with sample data

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth.js | Yes |
| `REDIS_URL` | Redis connection string | No |
| `SENTRY_DSN` | Sentry error tracking DSN | No |
| `SMTP_HOST` | SMTP server for emails | No |
| `AWS_S3_BUCKET` | S3 bucket for certificates | No |

### Database Schema

The application uses the following main entities:

- **Certificates**: Store certificate information and verification status
- **VerificationLogs**: Audit trail of verification attempts
- **NewsletterSubscriptions**: Email newsletter subscriptions
- **ContactMessages**: Contact form submissions

## 🔒 Security Features

- **Rate Limiting**: API endpoints protected with rate limiting
- **Input Sanitization**: All user inputs are sanitized
- **CORS Protection**: Configured CORS headers
- **XSS Protection**: Content Security Policy headers
- **CSRF Protection**: CSRF tokens for forms
- **SQL Injection Prevention**: Parameterized queries with Prisma

## ♿ Accessibility

- **WCAG AA Compliance**: Semantic HTML and ARIA attributes
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper labeling and descriptions
- **Focus Management**: Visible focus indicators
- **Reduced Motion**: Respects `prefers-reduced-motion`

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy automatically on push to main branch**

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm run start
   ```

### Environment Setup

#### Production Environment Variables

```env
DATABASE_URL="postgresql://user:pass@host:5432/ciiq_prod"
NEXTAUTH_URL="https://ciiq.com"
NEXTAUTH_SECRET="your-production-secret"
REDIS_URL="redis://your-redis-host:6379"
SENTRY_DSN="https://your-sentry-dsn@sentry.io/project-id"
```

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Accessibility Tests
```bash
npm run test:a11y
```

## 📊 Monitoring

### Error Tracking
- **Sentry**: Automatic error reporting and performance monitoring
- **Custom Logging**: Structured logging for API requests

### Analytics
- **Plausible**: Privacy-focused analytics
- **Google Analytics**: Optional GA4 integration

## 🔄 API Endpoints

### Certificate Verification
- `POST /api/verify` - Verify a certificate
- `GET /api/verify/download` - Download certificate (with token)

### Newsletter
- `POST /api/newsletter` - Subscribe to newsletter

### Contact
- `POST /api/contact` - Submit contact form

## 📝 API Documentation

### Verify Certificate

**Endpoint**: `POST /api/verify`

**Request Body**:
```json
{
  "studentId": "VER-2025-0001"
}
```

**Response**:
```json
{
  "status": "verified",
  "details": {
    "id": "VER-2025-0001",
    "name": "John Smith",
    "course": "Certified Ethical Hacker (CEH)",
    "issuedAt": "2024-01-15",
    "certificateUrl": "https://example.com/certificates/VER-2025-0001.pdf"
  }
}
```

## 🎨 Theme Configuration

The application uses a Dark Cyber + Education theme with the following color palette:

- **Background**: `#07080A`
- **Surface**: `#0B0E13`
- **Primary**: `#00E5FF`
- **Accent**: `#7C3AED`
- **CTA**: `#06B6D4`
- **Education**: `#2DD4BF`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.ciiq.com](https://docs.ciiq.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/ciiq/issues)
- **Email**: support@ciiq.com
- **Discord**: [Join our community](https://discord.gg/ciiq)

## 🗺️ Roadmap

- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app
- [ ] Blockchain integration
- [ ] AI-powered fraud detection
- [ ] Enterprise SSO integration

---

**Built with ❤️ by the Cyber Intel IQ team**