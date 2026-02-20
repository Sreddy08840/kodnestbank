## Kodbank - Secure Banking Demo

Kodbank is a full-stack demo banking web application built with **Node.js**, **Express**, **MySQL (Aiven compatible)** and a modern **glassmorphism** UI.

It demonstrates:

- **Secure registration and login**
- **Password hashing with bcrypt**
- **JWT-based authentication**
- **HTTP-only cookie token storage**
- **Protected dashboard route**
- **Balance retrieval with celebration confetti**

---

### Tech Stack

- **Backend**: Node.js, Express
- **Database**: MySQL / Aiven MySQL
- **Authentication**: JWT stored in HTTP-only cookies
- **Password Hashing**: bcrypt
- **Frontend**: HTML, CSS, JavaScript (with animations and canvas confetti)

---

### Project Structure

```text
kodbank/
  server/
    config/
      db.js
    controllers/
      authController.js
      userController.js
    middleware/
      authMiddleware.js
      errorHandler.js
    models/
      userModel.js
      tokenModel.js
    routes/
      authRoutes.js
      userRoutes.js
    app.js
    server.js

  client/
    pages/
      register.html
      login.html
      dashboard.html
    css/
      styles.css
    js/
      register.js
      login.js
      dashboard.js
      confetti.js

  .env
  package.json
  README.md
```

---

### Database Schema

Create a **database** (e.g. `kodbank`) and then run:

```sql
CREATE TABLE KodUser (
  uid        VARCHAR(50)  PRIMARY KEY,
  username   VARCHAR(50)  NOT NULL UNIQUE,
  email      VARCHAR(120) NOT NULL,
  password   VARCHAR(255) NOT NULL,
  balance    DECIMAL(15,2) NOT NULL DEFAULT 100000.00,
  phone      VARCHAR(30)  NOT NULL,
  role       VARCHAR(20)  NOT NULL CHECK (role = 'Customer')
);

CREATE TABLE UserToken (
  tid     BIGINT AUTO_INCREMENT PRIMARY KEY,
  token   VARCHAR(512) NOT NULL,
  uid     VARCHAR(50)  NOT NULL,
  expiry  DATETIME     NOT NULL,
  CONSTRAINT fk_token_user
    FOREIGN KEY (uid) REFERENCES KodUser(uid)
      ON DELETE CASCADE
);
```

> On some MySQL versions that do not support `CHECK`, you can omit the `CHECK (role = 'Customer')` constraint and enforce this in the application only.

For **Aiven MySQL**, ensure the database and tables are created on your Aiven instance.

---

### Environment Configuration

Copy `.env` and update values:

```text
PORT=4000

DB_HOST=your-mysql-host
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=kodbank

# For Aiven MySQL, this is usually true (SSL required)
DB_SSL=false

JWT_SECRET=replace_with_a_strong_random_secret
JWT_EXPIRY=1h

COOKIE_SECURE=false
COOKIE_NAME=kodbank_token
```

**Notes:**

- For **local development**, `COOKIE_SECURE=false` so cookies work over HTTP.
- For **production/HTTPS**, set `COOKIE_SECURE=true`.
- For **Aiven**, set `DB_SSL=true`. If you need custom CA certificates, extend `server/config/db.js` accordingly.

---

### Install & Run

From the project root:

```bash
npm install
npm run dev   # or: npm start
```

The server will start at `http://localhost:4000`.

Navigate to:

- `http://localhost:4000/register` – registration page
- `http://localhost:4000/login` – login page
- `http://localhost:4000/userdashboard` – protected dashboard (requires valid JWT cookie)

---

### Security Flow

1. **Registration**
   - User submits **UID, username, email, phone, password, role** via `/register`.
   - Backend:
     - Hashes password with **bcrypt**.
     - Sets default **balance = 100000** (and database default).
     - Stores record in `KodUser`.
   - Frontend redirects to **Login** on success.

2. **Login**
   - User submits **username + password** to `/api/auth/login`.
   - Backend:
     - Fetches user from `KodUser`.
     - Verifies password using **bcrypt.compare**.
     - Creates a **JWT** with:
       - subject = username
       - claim `role = 'Customer'`
       - claim `uid = user.uid`
       - expiry = `JWT_EXPIRY` (default 1h)
     - Stores JWT in `UserToken` with expiry.
     - Sends JWT as an **HTTP-only cookie**.
   - Frontend redirects to **`/userdashboard`**.

3. **Protected Dashboard**
   - Route `/userdashboard` is protected by middleware:
     - Reads cookie, verifies JWT signature and expiry.
     - Ensures token is present and unexpired in `UserToken`.
     - Redirects to `/login` if invalid/expired.

4. **Check Balance**
   - Dashboard "Check Balance" button calls `GET /api/user/balance` with `credentials: 'include'`.
   - Backend:
     - Extracts JWT from HTTP-only cookie.
     - Verifies signature and expiry.
     - Confirms the token still exists in `UserToken` and is not expired.
     - Fetches `balance` from `KodUser` and returns it.
   - Frontend:
     - Animates the balance display with a **scale & fade-in** effect.
     - Triggers a **canvas-based confetti** celebration.

5. **Logout**
   - Dashboard "Sign out" posts to `/api/auth/logout`.
   - Backend clears the JWT cookie.

---

### Frontend UI Highlights

- **Glassmorphism card** with blurred background and soft gradients.
- **Responsive design** with mobile-friendly layout.
- **Animated primary button** with hover and press states.
- **Status chips** for inline success/error feedback.
- **Confetti animation** using `<canvas>` for celebrations on successful balance fetch.

---

### Notes for Production Hardening

- Use **HTTPS** and set `COOKIE_SECURE=true`.
- Use a strong, random `JWT_SECRET` and rotate it periodically.
- Add **rate limiting** and more detailed validation on registration/login.
- Store **tokens with explicit revocation** and add logout-all-sessions endpoints if needed.
- Plug in observability/logging for authentication events.

