# Linear Clone

A high-fidelity fullstack clone of Linear.app built with Next.js, Prisma, and TypeScript.

## Setup

### Prerequisites

- Node.js 18+ or Bun
- pnpm (recommended)

### Local Development

```bash
# Install dependencies
pnpm install

# Setup database
npx prisma generate
DATABASE_URL="file:./dev.db" npx prisma migrate dev

# Start dev server
pnpm dev
```

App runs at `http://localhost:3000`

### Docker

```bash
# Using docker-compose (recommended)
docker-compose up -d

# Or build and run manually
docker build -t linear-clone .
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./dev.db" \
  linear-clone
```

### Database Commands

```bash
# Open Prisma Studio
DATABASE_URL="file:./dev.db" npx prisma studio

# Reset database
DATABASE_URL="file:./dev.db" npx prisma migrate reset

# Create migration
DATABASE_URL="file:./dev.db" npx prisma migrate dev --name <name>
```

### Environment Variables

```env
# Development (SQLite)
DATABASE_URL="file:./dev.db"

# Production (PostgreSQL)
DATABASE_URL="postgresql://user:pass@host:5432/db"
```

## License

This project is a portfolio/educational demonstration.
