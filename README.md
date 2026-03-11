# Shop.Project

Full-stack monorepo with:
- **Shop.API** — Express + TypeScript REST API (MySQL)
- **Shop.Admin** — EJS-based admin panel (MVC, session auth)
- **Shop.Client** — React + Vite + TypeScript SPA

All served from a single Express server on **http://localhost:3000**.

---

## Prerequisites

- Node.js v20+
- MySQL 8+ running locally

---

## Setup

### 1. Database

```sql
-- In MySQL client:
source database/schema.sql
source database/seed.sql
```

### 2. Environment

```bash
cp .env.example .env
# Edit .env — set DB_HOST, DB_USER, DB_PASSWORD
```

### 3. Backend (root directory)

```bash
npm install
npm run dev        # starts server with nodemon at http://localhost:3000
```

### 4. Shop.Client (development)

```bash
cd Shop.Client
npm install
npm run dev        # Vite dev server at http://localhost:5173
                   # Proxies /api to http://localhost:3000
```

### 5. Build Shop.Client for production

```bash
cd Shop.Client && npm run build
# Built files go to Shop.Client/dist/
# Server serves them at http://localhost:3000/
```

---

## URL Overview

| Path | Description |
|---|---|
| `http://localhost:3000/` | React client (production build) |
| `http://localhost:3000/api/products` | Products API |
| `http://localhost:3000/admin` | Admin panel |
| `http://localhost:5173/` | React client (dev server) |

### Admin Credentials (default)
- Username: `admin`
- Password: `admin`

---

## API Endpoints

### Products
| Method | Path | Description |
|---|---|---|
| GET | `/api/products` | List all products (with comment count) |
| GET | `/api/products/stats` | Get count and total price |
| POST | `/api/products` | Create product → returns `IProduct` |
| GET | `/api/products/:id` | Get product |
| PATCH | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Similar Products
| Method | Path | Description |
|---|---|---|
| GET | `/api/products/:id/similar` | Get similar products (bidirectional) |
| POST | `/api/products/similar` | Add pairs `{ pairs: [{product_id, similar_product_id}] }` |
| DELETE | `/api/products/similar` | Remove all connections `{ ids: [...] }` |

### Images & Comments
| Method | Path | Description |
|---|---|---|
| GET | `/api/products/:id/images` | List images |
| POST | `/api/products/:id/images` | Add image `{ url }` |
| DELETE | `/api/products/:id/images/:imageId` | Delete image |
| GET | `/api/products/:id/comments` | List comments |
| POST | `/api/products/:id/comments` | Add comment `{ title, email, body }` |
| DELETE | `/api/products/:id/comments/:commentId` | Delete comment |

---

## Project Structure

```
Shop.Project/
├── Shop.API/src/          ← Express REST API
│   ├── controllers/
│   ├── models/            ← MySQL queries via mysql2
│   ├── routes/
│   ├── validators/        ← express-validator rules
│   ├── database/          ← MySQL connection pool
│   └── app.ts             ← Main server entry point
├── Shop.Admin/src/        ← Admin panel (EJS + MVC)
│   ├── controllers/
│   ├── models/            ← Calls Shop.API via axios
│   ├── middleware/        ← Session auth guard
│   ├── views/             ← EJS templates (Bootstrap 5)
│   └── app.ts             ← Express sub-app
├── Shop.Client/           ← React SPA
│   └── src/
│       ├── pages/         ← Home, ProductsList, ProductDetail
│       ├── components/    ← ProductCard, Filter, CommentForm, Loader
│       ├── store/         ← Redux Toolkit slice
│       ├── api/           ← Axios API client
│       └── types/         ← TypeScript interfaces
└── database/
    ├── schema.sql         ← CREATE TABLE statements
    └── seed.sql           ← Sample data (12 products)
```

---

## Similar Products SQL (bonus)

```sql
-- New table for similar product relationships
CREATE TABLE IF NOT EXISTS similar_products (
  product_id VARCHAR(36) NOT NULL,
  similar_product_id VARCHAR(36) NOT NULL,
  PRIMARY KEY (product_id, similar_product_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
  FOREIGN KEY (similar_product_id) REFERENCES products(product_id) ON DELETE CASCADE
);
```

Queries are **bidirectional** — a single row `(A, B)` means A is similar to B AND B is similar to A.
