# Troubleshooting Guide

## Common Issues and Solutions

### 1. Database Connection Issues

**Problem**: Cannot connect to PostgreSQL database
**Solution**: 
- Ensure Docker is running: `docker-compose up -d db`
- Check database credentials in `.env` file
- Verify PostgreSQL is accepting connections: `docker-compose logs db`

### 2. Port Conflicts

**Problem**: Port already in use error
**Solution**:
- Change ports in `docker-compose.yml` and `.env` files
- Kill processes using the ports: `lsof -i :3000` then `kill -9 <PID>`
- Use different ports for each service

### 3. gRPC Service Not Starting

**Problem**: gRPC microservice fails to start
**Solution**:
- Ensure the main application is not using port 50051
- Check proto file for syntax errors
- Verify gRPC dependencies are installed: `npm install @grpc/grpc-js @grpc/proto-loader`

### 4. Missing Environment Variables

**Problem**: Application crashes with undefined environment variables
**Solution**:
- Create a `.env` file with required variables:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=student_management
NODE_ENV=development
PORT=3000
```

### 5. Migration Errors

**Problem**: Database migrations fail to run
**Solution**:
- Ensure database is running and accessible
- Check database credentials
- Run migrations manually: `npm run migration:run`
- Reset migrations if needed: `npm run migration:revert`

### 6. Test Failures

**Problem**: Tests fail to run or pass
**Solution**:
- Ensure all services are running
- Check test database configuration
- Run tests with verbose output: `npm run test -- --verbose`
- Clear test cache: `npm run test -- --clearCache`

## Debugging Tips

### Enable Detailed Logging
Set environment variables for more detailed logs:
```bash
export DEBUG=nestjs:*,-nestjs:router
export LOG_LEVEL=debug
```

### Monitor Network Traffic
Use tools like Wireshark or tcpdump to monitor network traffic between services.

### Check Docker Logs
View logs for specific services:
```bash
docker-compose logs api
docker-compose logs db
```

### Validate Proto Files
Check gRPC proto files for syntax errors:
```bash
protoc --validate_out=. proto/student.proto
```

## Performance Issues

### Slow Database Queries
- Enable SQL logging in TypeORM configuration
- Add database indexes for frequently queried fields
- Use query builder for complex queries
- Monitor slow query logs

### High Memory Usage
- Check for memory leaks in services
- Implement proper cleanup in WebSocket connections
- Use connection pooling for database connections
- Monitor heap usage with Node.js profiling tools

### Latency Problems
- Use the built-in latency interceptor to identify slow endpoints
- Profile CPU usage during high-load scenarios
- Optimize database queries
- Consider caching strategies for frequently accessed data

## Security Considerations

### CORS Issues
- Configure CORS settings in `main.ts`
- Allow only trusted origins in production
- Test CORS configuration with different origins

### Rate Limiting
- Adjust throttler settings in `app.module.ts`
- Monitor rate limiting logs
- Implement custom rate limiting strategies if needed

### Input Validation
- Ensure all DTOs have proper validation decorators
- Test edge cases with invalid input
- Sanitize user input to prevent injection attacks

## Development Workflow

### Hot Reload Not Working
- Ensure you're running in development mode: `make dev`
- Check file watching permissions
- Restart development server if needed

### Code Changes Not Reflected
- Clear Node.js module cache
- Rebuild the application: `make build`
- Restart Docker containers: `make docker-down && make docker-up`

### Dependency Issues
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for conflicting dependency versions
- Update dependencies to compatible versions

## Production Deployment

### Environment Variables
Ensure all production environment variables are set:
- Database connection details
- Security secrets
- Logging configuration
- Performance tuning parameters

### SSL/TLS Configuration
- Configure HTTPS in production
- Use reverse proxy (nginx, Apache) for SSL termination
- Obtain SSL certificates from trusted CA

### Monitoring and Alerting
- Set up application performance monitoring (APM)
- Configure error tracking and alerting
- Implement health checks for load balancers
- Monitor resource utilization (CPU, memory, disk)

### Backup and Recovery
- Implement regular database backups
- Test backup restoration procedures
- Store backups in secure, geographically distributed locations
- Document disaster recovery procedures