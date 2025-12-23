# 🚀 Multi-Protocol NestJS API

[![CI/CD](https://github.com/your-org/nestjs-multi-protocol-api/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org/nestjs-multi-protocol-api/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.x-red.svg)](https://nestjs.com/)

A production-ready NestJS application demonstrating the same business logic implemented with 4 different API communication patterns:

1. **REST** - Traditional HTTP endpoints
2. **GraphQL** - Query language for APIs
3. **gRPC** - High-performance RPC framework
4. **WebSockets** - Real-time bidirectional communication

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│   REST Client   │    │ GraphQL Client   │    │   gRPC Client    │
└─────────┬───────┘    └─────────┬────────┘    └─────────┬────────┘
          │                      │                       │
┌─────────▼──────────────────────▼───────────────────────▼────────┐
│                    NestJS Application                         │
│                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │ REST/GraphQL│  │   Services  │  │   gRPC      │            │
│  │ Controllers │◄─┤ (Business   │◄─┤ Controllers │            │
│  └─────────────┘  │  Logic)     │  └─────────────┘            │
│                   └──────┬──────┘                             │
│                          │                                    │
│                   ┌──────▼──────┐                             │
│                   │   Entities  │                             │
│                   │  (TypeORM)  │                             │
│                   └──────┬──────┘                             │
│                          │                                    │
│                   ┌──────▼──────┐                             │
│                   │ PostgreSQL  │                             │
│                   │  Database   │                             │
└────────────────────────────────────────────────────────────────┘
```

### 🎯 Key Architectural Principles

1. **Separation of Concerns** - Business logic resides solely in services
2. **Protocol Agnostic** - Same services power all communication protocols
3. **Type Safety** - Strict TypeScript typing throughout
4. **Production Ready** - Security, monitoring, and performance optimizations
5. **Developer Experience** - Comprehensive tooling and documentation

## 📁 Project Structure

```
src/
├── config/           # Configuration files
├── controllers/      # REST controllers
├── dto/              # Data Transfer Objects
├── entities/         # TypeORM entities
├── filters/          # Exception filters
├── graphql/          # GraphQL resolvers and inputs
├── grpc/             # gRPC controllers and interfaces
├── interceptors/     # Custom interceptors
├── migrations/       # Database migrations
├── modules/          # NestJS modules
├── seeders/          # Database seeders
├── services/         # Business logic services
├── utils/            # Utility functions
├── websockets/       # WebSocket gateways
├── main.ts           # Main REST/GraphQL application
└── grpc-main.ts      # gRPC microservice
```

## 📚 Documentation

- [Architecture Overview](docs/architecture.md) - Detailed system architecture
- [Protocol Implementation Guide](docs/protocols.md) - Guide for each communication protocol
- [Environment Configuration](docs/environment.md) - Environment variables and configuration
- [Troubleshooting Guide](docs/troubleshooting.md) - Common issues and solutions

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- Docker & Docker Compose
- PostgreSQL (if running without Docker)

### Quick Setup

```bash
# Clone the repository
git clone <repository-url>
cd nestjs-multi-protocol-api

# Install dependencies
npm install

# Start with Docker (recommended)
make setup
```

### Manual Setup

```bash
# Start database
docker-compose up -d db

# Run migrations
make migrate

# Seed database
make seed

# Start development server
make dev
```

### Running All Services

This project runs multiple services concurrently:

1. **Main Application** (REST/GraphQL/WebSocket) - Port 3000
2. **gRPC Service** - Port 50051

```bash
# Terminal 1: Start main application
make dev

# Terminal 2: Start gRPC service
make grpc
```

> Note: The `make grpc` command runs `npm run start:grpc` which starts the gRPC microservice.

## 🧪 API Endpoints

### REST API

Base URL: `http://localhost:3000`

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| GET    | `/students`        | Get all students         |
| GET    | `/students/:id`    | Get student by ID        |
| POST   | `/students`        | Create a new student     |
| PUT    | `/students/:id`    | Update student by ID     |
| DELETE | `/students/:id`    | Delete student by ID     |
| POST   | `/students/:id/enroll` | Enroll student in course |

Swagger UI: http://localhost:3000/api/docs

### GraphQL API

Playground: http://localhost:3000/graphql

Example query:
```graphql
query {
  students {
    id
    name
    email
    courses {
      id
      title
    }
  }
}
```

### gRPC API

Service: `StudentService`
Methods:
- `CreateStudent`
- `GetStudent`
- `GetAllStudents`
- `UpdateStudent`
- `DeleteStudent`
- `EnrollStudent`

Proto file: `proto/student.proto`

### WebSocket API

Connect to: `ws://localhost:3000`

Events:
- `createStudent` - Create a new student
- `enrollStudent` - Enroll student in course
- `studentCreated` - Student created notification
- `studentEnrolled` - Student enrollment notification

## 🛠️ Development Commands

```bash
# Development
make dev          # Start development server
make grpc         # Start gRPC microservice
make build        # Build the project
make lint         # Run linter
make format       # Format code
make test         # Run tests

# Docker
make docker-up    # Start Docker containers
make docker-down  # Stop Docker containers
make docker-logs  # View Docker logs

# Database
make migrate      # Run database migrations
make rollback     # Rollback last migration
make seed         # Run seeders

# Documentation
make swagger      # Show Swagger URL
make playground   # Show GraphQL Playground URL

# Full setup
make setup        # Complete project setup
```

## 🌍 Environment Configuration

The project uses environment variables for configuration with validation:

- `.env.development` - Development environment
- `.env.production` - Production environment
- `.env.test` - Test environment

All environment variables are validated at startup to ensure correct types and required values.

## 🔒 Security & Performance Features

### Security
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Request throttling
- **Input Validation** - Class-validator decorators

### Performance
- **Global Interceptors** - Latency and payload size monitoring
- **Global Exception Filter** - Consistent error handling
- **TypeORM Connection Pooling** - Efficient database connections

### Monitoring
- Latency logging for all requests
- Payload size tracking
- Error reporting with stack traces

### Observability Features

1. **Latency Tracking** - Global interceptor logs execution time for all endpoints
2. **Payload Analysis** - Monitor response sizes to optimize bandwidth usage
3. **Error Reporting** - Centralized exception handling with detailed stack traces
4. **Protocol Metrics** - Compare performance across REST, GraphQL, gRPC, and WebSocket

### Viewing Metrics

Metrics are logged to the console in development mode. In production, integrate with monitoring solutions like:
- Prometheus + Grafana
- Datadog
- New Relic
- AWS CloudWatch

## 📊 Metrics Comparison

| Protocol  | Latency | Payload Size | Caching | Browser Support | Best Use Case              |
|-----------|---------|--------------|---------|-----------------|----------------------------|
| REST      | Medium  | Large        | Easy    | Excellent       | Public APIs, CRUD systems  |
| GraphQL   | Medium  | Small        | Hard    | Excellent       | Frontend-heavy applications|
| gRPC      | Low     | Very Small   | None    | Limited         | Internal microservices     |
| WebSocket | Very Low| Minimal      | None    | Excellent       | Real-time applications     |

### 📈 Benchmarking Guide

To benchmark the different protocols:

1. **Start the application**: `make setup`
2. **Run load tests**: Use tools like `k6`, `Artillery`, or `wrk`
3. **Monitor metrics**: Check console output for latency and payload data
4. **Compare results**: Run identical scenarios across all protocols

### Sample Benchmark Commands

```bash
# REST API benchmark
npm run bench:rest

# GraphQL API benchmark
npm run bench:graphql

# gRPC benchmark (requires ghz)
ghz --proto ./proto/student.proto \
    --call student.StudentService.GetAllStudents \
    --duration 30s \
    --concurrency 50 \
    localhost:50051

# WebSocket benchmark (requires Thor)
thor --amount 1000 ws://localhost:3000
```

### Interpreting Results

Key metrics to monitor during benchmarking:

1. **Requests Per Second (RPS)** - Throughput measurement
2. **Latency Percentiles** - Response time distribution
3. **Error Rate** - Reliability indicator
4. **Memory Usage** - Resource consumption
5. **CPU Utilization** - Processing efficiency

Our custom interceptors log latency and payload size for each request, providing real-time insights during testing.

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### End-to-End Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

### Protocol-Specific Testing

- **REST/GraphQL**: Supertest-based e2e tests
- **gRPC**: Custom client test script (`test/grpc-client.test.ts`)
- **WebSocket**: Custom client test script (`test/websocket-client.test.ts`)

### Running Tests with Docker
```bash
# Start test database
docker-compose up -d db

# Run all tests
npm run test
npm run test:e2e

# Generate coverage report
npm run test:cov
```

## 📦 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Environment Variables
Create a `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=student_management
NODE_ENV=production
PORT=3000
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎓 Learning Resources

This project demonstrates advanced concepts in API design and implementation:

- **Polyglot Persistence** - Using the right tool for each job
- **Microservices Patterns** - Shared services across protocols
- **Observability** - Monitoring and metrics collection
- **Security Best Practices** - Helmet, CORS, and rate limiting
- **DevOps Ready** - Docker, CI/CD, and deployment strategies

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [TypeORM](https://typeorm.io/) - ORM for TypeScript and JavaScript
- [Apollo GraphQL](https://www.apollographql.com/) - GraphQL platform
- [gRPC](https://grpc.io/) - High-performance RPC framework
- [Socket.IO](https://socket.io/) - Real-time bidirectional communication

## 📢 Feedback & Contributions

We welcome contributions and feedback! Feel free to:
- Open issues for bugs or feature requests
- Submit PRs for improvements
- Share your own protocol implementations
- Star the repo if you find it useful

---

<p align="center">
  <strong> Built with ❤️ using NestJS, TypeScript, and modern web technologies </strong>
</p>

<p align="center">
  <a href="https://linkedin.com/in/your-profile">
    <img src="https://img.shields.io/badge/Follow%20on%20LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white" alt="Follow on LinkedIn">
  </a>
  <a href="https://twitter.com/your-handle">
    <img src="https://img.shields.io/badge/Follow%20on%20Twitter-1DA1F2?style=flat&logo=twitter&logoColor=white" alt="Follow on Twitter">
  </a>
</p>