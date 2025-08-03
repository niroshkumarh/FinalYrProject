# Environment Setup

This project requires the following environment variables to be set:

## Required Environment Variables

### Application Configuration
- `SECRET_KEY`: Your application secret key
- `DATABASE_URL`: PostgreSQL database connection string

### Microsoft SSO (Azure AD) Configuration
- `MS_CLIENT_ID`: Your Azure AD application client ID
- `MS_CLIENT_SECRET`: Your Azure AD application client secret
- `MS_AUTHORITY`: Azure AD authority URL (e.g., https://login.microsoftonline.com/your-tenant-id)

### JWT Configuration
- `JWT_SECRET`: Secret key for JWT token signing

## Setup Instructions

1. Create a `.env` file in the root directory
2. Add the required environment variables with your actual values
3. Never commit the `.env` file to version control

## Example .env file structure:
```
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:4532/finalyrproject
MS_CLIENT_ID=your-azure-client-id
MS_CLIENT_SECRET=your-azure-client-secret
MS_AUTHORITY=https://login.microsoftonline.com/your-tenant-id
JWT_SECRET=your-jwt-secret-key
``` 