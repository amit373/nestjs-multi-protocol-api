# Variables
DOCKER_COMPOSE = docker-compose
NPM = npm
TYPEORM = npx typeorm-ts-node-commonjs

# Default target
.PHONY: help
help:
	@echo "Available commands:"
	@echo "  make setup     - Setup the entire project (docker + migrate + seed + dev)"
	@echo "  make dev       - Start development server"
	@echo "  make grpc      - Start gRPC microservice"
	@echo "  make build     - Build the project"
	@echo "  make lint      - Run linter"
	@echo "  make format    - Format code"
	@echo "  make test      - Run tests"
	@echo "  make docker-up - Start Docker containers"
	@echo "  make docker-down - Stop Docker containers"
	@echo "  make docker-logs - View Docker logs"
	@echo "  make migrate   - Run database migrations"
	@echo "  make rollback  - Rollback last migration"
	@echo "  make seed      - Run seeders"
	@echo "  make swagger   - Show Swagger URL"
	@echo "  make playground - Show GraphQL Playground URL"

# Setup the entire project
.PHONY: setup
setup: docker-up migrate seed dev

# Development
.PHONY: dev
dev: kill-port ensure-db
	NODE_ENV=development ${NPM} run start:dev

.PHONY: kill-port
kill-port:
	@PIDS="$$(lsof -ti :3000 || true)"; \
	if [ -n "$$PIDS" ]; then \
		echo "Killing processes on port 3000: $$PIDS"; \
		kill -9 $$PIDS; \
	else \
		echo "No processes running on port 3000"; \
	fi

.PHONY: ensure-db
ensure-db:
	@echo "Ensuring Docker database is running..."
	@${DOCKER_COMPOSE} up -d db
	@echo "Waiting for database to be ready..."
	@sleep 3

.PHONY: grpc
grpc:
	${NPM} run start:grpc

# Build
.PHONY: build
build:
	${NPM} run build

# Linting
.PHONY: lint
lint:
	${NPM} run lint

# Formatting
.PHONY: format
format:
	${NPM} run format

# Testing
.PHONY: test
test:
	${NPM} run test

# Docker
.PHONY: docker-up
docker-up:
	${DOCKER_COMPOSE} up -d

.PHONY: docker-down
docker-down:
	${DOCKER_COMPOSE} down

.PHONY: docker-logs
docker-logs:
	${DOCKER_COMPOSE} logs -f

# Database
.PHONY: migrate
migrate: ensure-db
	NODE_ENV=development ${TYPEORM} migration:run -d src/config/data-source.ts

.PHONY: rollback
rollback:
	${TYPEORM} migration:revert -d src/config/data-source.ts

.PHONY: seed
seed: ensure-db
	NODE_ENV=development ${NPM} run seed:run

# Documentation
.PHONY: swagger
swagger:
	@echo "Swagger UI: http://localhost:3000/api/docs"

.PHONY: playground
playground:
	@echo "GraphQL Playground: http://localhost:3000/graphql"

# Clean up
.PHONY: clean
clean:
	${DOCKER_COMPOSE} down -v