# InsureAI - Smart Insurance Management Platform

A complete full-stack insurance platform with microservices backend and modern React frontend.

## Quick Start - Demo Credentials

### User Account (Customer Dashboard)
- **Email**: user@example.com
- **Password**: password

### Admin Account (Admin Panel)
- **Email**: admin@example.com
- **Password**: password

## Project Structure

```
├── app/                        # Next.js frontend application
│   ├── (auth)/                 # Authentication routes (login, register)
│   ├── /dashboard/             # Customer dashboard with sidebar
│   │   ├── page.tsx            # Main dashboard
│   │   ├── browse-policies/    # Browse available policies
│   │   ├── my-policies/        # User's active policies
│   │   └── file-claim/         # File insurance claims
│   ├── /admin/                 # Admin-only routes
│   │   ├── dashboard/          # Admin metrics and overview
│   │   ├── claims-review/      # Review pending claims
│   │   └── policies-management/# Create/manage policies
│   ├── page.tsx                # Landing page
│   └── layout.tsx              # Root layout with auth provider
│
├── components/
│   ├── sidebar.tsx             # Navigation sidebar
│   └── ui/                     # shadcn/ui components
│
├── lib/
│   ├── auth-context.tsx        # Authentication state management
│   └── api-client.ts           # API client utilities
│
└── backend/                    # Java Spring Boot microservices
    ├── auth-service/           # Authentication service (port 8001)
    ├── policy-service/         # Policy management service (port 8002)
    ├── claims-service/         # Claims processing service (port 8003)
    ├── common/                 # Shared DTOs and exceptions
    ├── scripts/                # Database migration scripts
    └── docker-compose.yml      # Container orchestration
```

## Frontend Features

### Authentication
- Login with demo credentials (user/admin)
- Sign up for new accounts
- Role-based access control (USER/ADMIN)
- JWT-based token management

### Customer Dashboard
- **Dashboard**: Overview of active policies and quick stats
- **Browse Policies**: Browse available insurance policies by type
- **My Policies**: View active insurance policies
- **File Claim**: Submit insurance claims with supporting documents

### Admin Panel
- **Admin Dashboard**: Key metrics and system overview
- **Claims Review**: Review pending claims with fraud detection scores
- **Policies Management**: Create, edit, and manage insurance policies

## Design System

### Color Palette
- **Primary**: Deep Teal (#0F766E) - Main brand color
- **Secondary**: Indigo (#4338CA) - Secondary actions
- **Accent**: Emerald (#10B981) - Highlights and success states
- **Destructive**: Red - Warnings and rejections
- **Background**: Warm off-white (#FAFAFA)

### Typography
- **Sans Font**: Inter (default system font)
- **Mono Font**: Space Mono (for code blocks)

## Running the Application

### Frontend (Next.js)
```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Production build
pnpm build
pnpm start
```

Access at: http://localhost:3000

### Backend (Spring Boot)

**Note**: Backend services require Java 17+ and Maven

```bash
cd backend

# Build all services
mvn clean package

# Run with Docker Compose
docker-compose up

# Or run services individually
cd auth-service
mvn spring-boot:run

cd ../policy-service
mvn spring-boot:run

cd ../claims-service
mvn spring-boot:run
```

**Services**:
- Auth Service: http://localhost:8001
- Policy Service: http://localhost:8002
- Claims Service: http://localhost:8003
- PostgreSQL: localhost:5432

### Database
Run migrations after starting PostgreSQL:
```bash
psql -U postgres -d insureai < backend/scripts/01-init-schema.sql
```

## API Endpoints

### Auth Service (8001)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Policy Service (8002)
- `GET /api/policies` - Get all policies
- `POST /api/policies` - Create policy
- `GET /api/policies/{id}` - Get policy details
- `PUT /api/policies/{id}` - Update policy
- `DELETE /api/policies/{id}` - Delete policy
- `GET /api/recommendations` - Get AI policy recommendations

### Claims Service (8003)
- `POST /api/claims` - Submit new claim
- `GET /api/claims/{userId}` - Get user's claims
- `GET /api/claims/{id}` - Get claim details
- `PUT /api/claims/{id}/approve` - Approve claim
- `PUT /api/claims/{id}/reject` - Reject claim
- `POST /api/claims/{id}/documents` - Upload supporting documents

## Key Features

✅ **Microservices Architecture** - Decoupled services for scalability
✅ **JWT Authentication** - Secure token-based auth
✅ **Role-Based Access Control** - User and Admin roles
✅ **AI-Powered Recommendations** - Rule-based policy recommendations
✅ **Fraud Detection** - Automated fraud risk scoring
✅ **Responsive Design** - Mobile-friendly UI
✅ **Dark/Light Theme Support** - Design tokens for theming
✅ **Docker Ready** - Containerized deployment

## Technologies

### Frontend
- Next.js 16 (React Server Components)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Backend
- Java 17+
- Spring Boot 3.x
- Spring Data JPA
- Spring Security
- JWT (JSON Web Tokens)
- PostgreSQL

### DevOps
- Docker & Docker Compose
- Maven (build tool)
- Git

## File Structure Details

### Components
- `Sidebar` - Main navigation with active route highlighting
- All UI components from shadcn/ui (buttons, cards, badges, etc.)

### Context & Hooks
- `useAuth()` - Access authentication state and functions
- `AuthContext` - Provides user, login, register, logout

### API Utilities
- `apiClient` - Axios instance with JWT injection
- Service functions for auth, policies, and claims

## Security Features

- ✅ JWT token-based authentication
- ✅ Secure password hashing (bcrypt on backend)
- ✅ CORS configuration
- ✅ Row-level security (RLS) on database
- ✅ Input validation and sanitization
- ✅ Fraud detection on claims

## Troubleshooting

### "Cannot have two parallel pages" error
- ✅ Fixed: Routes reorganized to avoid conflicts
- Customer pages now under `/dashboard/*`
- Admin pages under `/admin/*`

### Backend connection errors
- ✅ Frontend works with demo data by default
- For real backend, ensure Spring services are running
- Check `NEXT_PUBLIC_API_URL` environment variable

### Database issues
- Ensure PostgreSQL is running: `docker-compose up -d postgres`
- Run migration script to create tables
- Check credentials in `.env` file

## Development

### Adding a New Page
1. Create folder in `app/` (e.g., `app/dashboard/new-page/`)
2. Create `page.tsx` with 'use client' directive
3. Import components and utilities
4. Add route to sidebar navigation

### Adding a New Component
1. Create file in `components/`
2. Use shadcn/ui components as base
3. Apply design tokens for colors
4. Export from component file

### Running Tests (Optional)
```bash
# Frontend tests
pnpm test

# Backend tests
mvn test
```

## Deployment

### Frontend (Vercel)
```bash
git push origin main
# Automatically deploys from git
```

### Backend (Docker)
```bash
docker-compose build
docker-compose push
docker-compose deploy
```

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error messages in browser console
3. Check backend logs: `docker-compose logs`
4. Ensure all ports are available (3000, 5432, 8001-8003)

---

**Built with ❤️ using InsureAI**
