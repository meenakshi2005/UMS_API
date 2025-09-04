# User CRUD + Auth Backend (Node.js + MySQL)

## Quick start
1. Copy `.env` and fill DB credentials and JWT secret.
2. Run `npm install`
3. Create the `users` table in your MySQL database:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

4. Start server:
- dev: `npm run dev` (requires nodemon)
- prod: `npm start`

API routes:
- POST /api/users/register
- POST /api/users/login
- GET /api/users/        (protected)
- GET /api/users/:id     (protected)
- PUT /api/users/:id     (protected)
- DELETE /api/users/:id  (protected)
