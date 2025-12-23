# Environment Configuration

## Overview

This project uses environment variables for configuration management with validation to ensure all required variables are present and correctly typed.

## Environment Files

The project supports multiple environment files based on the NODE_ENV value:

- `.env.development` - Development environment
- `.env.production` - Production environment
- `.env.test` - Test environment

## Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| NODE_ENV | Application environment | development, production, test |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_USERNAME | Database username | postgres |
| DB_PASSWORD | Database password | postgres |
| DB_NAME | Database name | student_management |
| PORT | Application port | 3000 |

## Validation

Environment variables are validated using class-validator decorators to ensure:

1. Correct data types
2. Required variables are present
3. Values conform to expected formats

## Docker Integration

The docker-compose.yml file uses the .env.production file for configuration. Environment variables can be overridden in the docker-compose.yml file as needed.

## Testing

Tests use the .env.test file for configuration. This ensures tests run against a separate test database.

## Adding New Environment Variables

To add new environment variables:

1. Add the variable to all .env.* files
2. Update the EnvironmentVariables class in `src/config/environment.validation.ts`
3. Add validation decorators as needed
4. Update the ConfigurationService class in `src/config/configuration.service.ts`
5. Add tests to verify the new configuration