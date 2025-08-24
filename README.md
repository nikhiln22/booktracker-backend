# BookTracker Backend

A backend API built with Bun, ElysiaJS, Drizzle ORM, and PostgreSQL for managing books and notes.

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/booktracker-backend.git
cd booktracker-backend
```

### 2. Install Dependencies

```bash
bun install
```

### 2. Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/booktracker
PORT=3000
```

### 3. Set Up the Database

Run the Drizzle Migration:

```bash
bunx drizzle-kit generate
bunx drizzle-kit push
```

### 4. Run the Server

```bash
bun run src/index.ts
```

Server will start on `http://localhost:3000`

## API Endpoints

### Books

- GET `/books` - Get all books
- POST `/books` - Create a book
- GET `/books/:id` - Get a book by ID
- PUT `/books/:id` - Update a book
- DELETE `/books/:id` - Delete a book

### Notes

- GET `/books/:id/notes` - Get notes for a book
- POST `/books/:id/notes` - Create a note for a book

## Tech Stack

- Bun (Runtime)
- ElysiaJS (Framework)
- Drizzle ORM (Database)
- PostgreSQL (Database)
- Zod (Validation)
- TypeScript
