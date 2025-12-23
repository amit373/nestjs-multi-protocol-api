# System Architecture

## Overview

This diagram illustrates the architecture of the multi-protocol API system:

```mermaid
graph TD
    A[Client Applications] --> B[API Gateway/Load Balancer]
    B --> C[NestJS Application Server]
    B --> D[gRPC Microservice]
    
    C --> E[Business Logic Services]
    D --> E
    
    E --> F[(PostgreSQL Database)]
    
    subgraph "Communication Protocols"
        G[REST/GraphQL] --> C
        H[gRPC] --> D
        I[WebSocket] --> C
    end
    
    subgraph "Monitoring & Security"
        J[Latency Interceptor]
        K[Payload Size Interceptor]
        L[Global Exception Filter]
        M[Rate Limiter]
        N[Helmet Security Headers]
    end
    
    C --> J
    C --> K
    C --> L
    C --> M
    C --> N
    
    D --> J
    D --> K
    D --> L
```

## Component Details

### 1. Client Applications
- Web browsers (REST/GraphQL/WebSocket)
- Mobile apps (REST/GraphQL)
- Backend services (gRPC)
- Desktop applications (gRPC)

### 2. API Gateway/Load Balancer
- Routes requests to appropriate services
- Handles SSL termination
- Provides basic DDoS protection

### 3. NestJS Application Server
- Handles REST, GraphQL, and WebSocket protocols
- Contains shared business logic services
- Implements security and monitoring features

### 4. gRPC Microservice
- Dedicated service for gRPC communication
- Shares the same business logic services
- Optimized for high-performance RPC calls

### 5. Business Logic Services
- Protocol-agnostic service layer
- Contains all core business logic
- Used by all communication protocols
- Implemented as NestJS providers

### 6. PostgreSQL Database
- Primary data store
- Managed through TypeORM
- Contains student and course entities
- Supports complex queries and relationships

### 7. Monitoring & Security Components
- **Latency Interceptor**: Tracks request processing time
- **Payload Size Interceptor**: Monitors response sizes
- **Global Exception Filter**: Centralized error handling
- **Rate Limiter**: Prevents API abuse
- **Helmet**: Adds security headers to HTTP responses