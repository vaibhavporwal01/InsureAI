# InsureAI Platform - Backend Microservices

This backend consists of three independent Spring Boot microservices:
- **Auth Service** (Port 8001): User authentication and authorization
- **Policy Service** (Port 8002): Insurance policy management and recommendations
- **Claims Service** (Port 8003): Claims processing and fraud detection

## Architecture

The backend uses a microservices architecture with:
- **Framework**: Spring Boot 3.3.0
- **Java Version**: 17
- **Database**: PostgreSQL 16 (shared schema)
- **Authentication**: JWT with HS512
- **Build Tool**: Maven 3.x

## Prerequisites

- Java 17+ JDK
- Maven 3.6+
- PostgreSQL 16+
- Docker & Docker Compose (for containerized deployment)

## Setup Instructions

### 1. Database Setup

```bash
# Create database
createdb insureai

# Run migration
psql -d insureai -f scripts/01-init-schema.sql
```

### 2. Environment Configuration

Copy `.env.example` to `.env` and update with your values:

```bash
cp .env.example .env
```

Key configurations needed:
- `DB_PASSWORD`: PostgreSQL password
- `JWT_SECRET`: Min 256 characters for HS512

### 3. Build All Services

```bash
# From backend/ directory
mvn clean install -DskipTests
```

### 4. Run Services Individually

```bash
# Terminal 1 - Auth Service
cd auth-service
mvn spring-boot:run

# Terminal 2 - Policy Service
cd policy-service
mvn spring-boot:run

# Terminal 3 - Claims Service
cd claims-service
mvn spring-boot:run
```

### 5. Run with Docker Compose

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Auth Service on port 8001
- Policy Service on port 8002
- Claims Service on port 8003

## API Documentation

### Auth Service (http://localhost:8001)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/refresh` - Refresh JWT token
- `GET /api/auth/validate` - Validate token

### Policy Service (http://localhost:8002)
- `GET /api/policies` - List all policies
- `POST /api/policies` - Create new policy (ADMIN)
- `GET /api/policies/{id}` - Get policy details
- `GET /api/policies/recommend` - Get recommendations
- `POST /api/user-policies` - Buy policy
- `GET /api/user-policies/{userId}` - Get user's policies

### Claims Service (http://localhost:8003)
- `POST /api/claims` - Submit claim
- `GET /api/claims/{id}` - Get claim details
- `GET /api/claims/user/{userId}` - Get user's claims
- `POST /api/claims/{id}/documents` - Upload document
- `PUT /api/claims/{id}/status` - Update status (ADMIN)
- `GET /api/claims/review` - Get claims for review (ADMIN)

## Module Structure

```
backend/
├── common/                    # Shared DTOs, exceptions, utilities
├── auth-service/              # User authentication & authorization
├── policy-service/            # Policy CRUD & recommendations
├── claims-service/            # Claims workflow & fraud detection
├── scripts/                   # Database migration scripts
├── docker-compose.yml         # Multi-container orchestration
└── README.md
```

## Testing

```bash
# Run unit tests
mvn test

# Run integration tests
mvn verify

# Run tests for specific service
cd auth-service
mvn test
```

## Common Issues & Solutions

### Database Connection Error
```
Check if PostgreSQL is running and connection string is correct in .env
```

### JWT Token Expired
```
Backend returns 401 Unauthorized. Frontend should use /api/auth/refresh endpoint
```

### CORS Errors
```
Update CORS_ALLOWED_ORIGINS in .env with your frontend URL
```

## Development Guide

### Adding a New Endpoint

1. Create controller method in service
2. Define request/response DTOs in common module
3. Implement business logic in service class
4. Add validation and error handling
5. Write unit tests
6. Document in API section above

### Exception Handling

All services use global exception handler for consistent error responses:
- `UnauthorizedException` → 401
- `ForbiddenException` → 403
- `ResourceNotFoundException` → 404
- `BadRequestException` → 400
- `DuplicateResourceException` → 409

## Deployment

### Production Checklist

- [ ] Set strong JWT_SECRET (256+ characters, random)
- [ ] Configure PostgreSQL with production credentials
- [ ] Enable HTTPS/TLS
- [ ] Set CORS_ALLOWED_ORIGINS to production domain
- [ ] Configure database backups
- [ ] Set up monitoring and logging
- [ ] Enable Spring Security with HTTPS enforcement
- [ ] Use environment-specific profiles (dev/prod)

### Scaling Strategy

Currently uses shared PostgreSQL. For scale:
1. Split databases per microservice (2-3 month timeline)
2. Add message queue (RabbitMQ/Kafka) for async operations
3. Implement caching layer (Redis) for policies
4. Add API gateway (Spring Cloud Gateway)

## Security Notes

- Passwords hashed with BCrypt
- JWT tokens expire after 15 minutes (configurable)
- Refresh tokens valid for 7 days
- All sensitive fields in .env, never in code
- Database has row-level audit logging
- Input validation on all endpoints
- CSRF protection enabled (STATELESS)

## Performance Considerations

- Database indexes on frequently queried fields
- Connection pooling configured (HikariCP)
- Response DTOs omit sensitive fields
- Lazy loading for related entities
- Consider caching for policy list (relatively static)

## Contact & Support

For architectural questions or issues, refer to the implementation plan in the project root.
