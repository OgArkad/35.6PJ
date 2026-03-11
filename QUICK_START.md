# Quick Start Guide

## 🚀 Run the Project in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
npm install --prefix Shop.Client
```

### Step 2: Setup Database
```bash
# Using MySQL CLI
mysql -u root < database/schema.sql
mysql -u root shop_db < database/seed.sql

# Or using MySQL GUI (connect to localhost, root user, no password)
# 1. Create database: CREATE DATABASE shop_db;
# 2. Run schema.sql
# 3. Run seed.sql
```

### Step 3: Start the Development Server
```bash
npm run dev
```

**Access the application**:
- 🏠 Client: http://localhost:3000
- 🛠️ Admin: http://localhost:3000/admin (Login: admin / admin)
- 🔌 API: http://localhost:3000/api

---

## 📝 Default Credentials

- **Admin Username**: admin
- **Admin Password**: admin
- **MySQL User**: root
- **MySQL Password**: (empty)
- **Port**: 3000

---

## 🏗️ Build for Production

```bash
# Build TypeScript
npm run build

# Build Client (generates dist/ folder)
npm run build:client

# Start production server
npm start
```

---

## ✅ What's Included

### ✨ Task 1: Similar Products
- ✅ Database table for relationships
- ✅ API endpoints (GET, POST, DELETE)
- ✅ Admin UI for managing similar products
- ✅ Client displays similar products on detail page

### ✨ Task 2: Product Creation
- ✅ Admin form to create new products
- ✅ "Add product" header link
- ✅ API returns created product
- ✅ Redirect to product detail after creation

### ✨ Task 3: React Client
- ✅ Home page with statistics
- ✅ Products list with filtering
- ✅ Product detail page
- ✅ Similar products display
- ✅ Comments section with form
- ✅ Redux state management
- ✅ React Router navigation
- ✅ Responsive design with Tailwind CSS

---

## 🐛 Troubleshooting

### Server won't start
- Ensure MySQL is running
- Check `.env` configuration
- Run `npm install` to get all dependencies

### Client build fails
- Run `npm install --prefix Shop.Client`
- Delete `Shop.Client/node_modules` and reinstall
- Check TypeScript errors: `tsc --noEmit`

### Can't access admin panel
- Ensure server is running (`npm run dev`)
- Use default credentials: admin/admin
- Check browser console for errors

### Database connection error
- Verify MySQL server is running
- Default connection: localhost:3306
- Default user: root (no password)
- Create database manually if needed: `CREATE DATABASE shop_db;`

---

## 📚 Architecture

```
User Request
    ↓
Vite Dev Server (http://localhost:3000)
    ├─ Static Files (React App)
    └─ Proxy to Express Server
        ├─ /     → React Client (SPA)
        ├─ /api  → REST API
        └─ /admin → Admin Panel (EJS)
            ↓
        Express Server
            ├─ Routing
            ├─ Controllers
            ├─ Models
            └─ Database (MySQL)
```

---

## 🎯 File Structure

```
Shop.Project/
├── Shop.API/           # REST API (Node.js + Express)
├── Shop.Admin/         # Admin Panel (Node.js + Express + EJS)
├── Shop.Client/        # React App
├── database/
│   ├── schema.sql      # Database structure
│   └── seed.sql        # Sample data
├── IMPLEMENTATION_GUIDE.md
└── QUICK_START.md      # This file
```

---

## 💡 Key Features

**Admin Panel**:
- Create/edit/delete products
- Manage images
- Manage comments
- Manage similar products (with smart filtering)

**Client App**:
- Search and filter products
- View product details with images
- Leave comments
- Navigate similar products
- Responsive design for all devices

**API**:
- RESTful endpoints for all operations
- Input validation
- Error handling
- Stats endpoint

---

## 🔗 API Endpoints

```
Products
- GET    /api/products              # Get all products
- POST   /api/products              # Create product
- GET    /api/products/stats        # Get stats
- GET    /api/products/:id          # Get product
- PATCH  /api/products/:id          # Update product
- DELETE /api/products/:id          # Delete product

Similar Products
- GET    /api/products/:id/similar  # Get similar
- POST   /api/products/similar      # Add similar
- DELETE /api/products/similar      # Delete similar

Images
- GET    /api/products/:id/images        # Get images
- POST   /api/products/:id/images        # Add image
- DELETE /api/products/:id/images/:imgId # Delete image

Comments
- GET    /api/products/:id/comments      # Get comments
- POST   /api/products/:id/comments      # Add comment
- DELETE /api/products/:id/comments/:id  # Delete comment
```

---

## 📊 Development Workflow

1. **Make changes** to code
2. **Watch recompiling** (nodemon + ts-node)
3. **Browser reloads** automatically (hot reload)
4. **See your changes** instantly

---

**Ready to go!** 🎉 Run `npm run dev` and start exploring!
