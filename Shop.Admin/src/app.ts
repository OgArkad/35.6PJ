import express from 'express';
import session from 'express-session';
import expressLayouts from 'express-ejs-layouts';
import methodOverride from 'method-override';
import path from 'path';
import dotenv from 'dotenv';

import { requireAuth } from './middleware/auth.middleware';
import * as AuthController from './controllers/auth.controller';
import * as ProductsController from './controllers/products.controller';

dotenv.config();

const adminApp = express();

// ─── View Engine ─────────────────────────────────────────────────────────────
adminApp.set('views', path.join(__dirname, '../src/views'));
adminApp.set('view engine', 'ejs');
adminApp.use(expressLayouts);
adminApp.set('layout', 'layout');

// ─── Middleware ───────────────────────────────────────────────────────────────
adminApp.use(express.urlencoded({ extended: true }));
adminApp.use(express.json());
adminApp.use(methodOverride('_method'));

adminApp.use(
  session({
    secret: process.env.SESSION_SECRET || 'shop-admin-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },
  })
);

// ─── Locals (available in all templates including layout.ejs) ─────────────────
adminApp.use((req, res, next) => {
  res.locals.isAuthenticated = req.session.authenticated || false;
  next();
});

// ─── Auth Routes ─────────────────────────────────────────────────────────────
adminApp.get('/', (req, res) => res.redirect('/admin/products'));
adminApp.get('/login', AuthController.showLogin);
adminApp.post('/login', AuthController.login);
adminApp.get('/logout', AuthController.logout);

// ─── Protected Product Routes ─────────────────────────────────────────────────
adminApp.get('/new-product', requireAuth, ProductsController.newProductForm);
adminApp.post('/new-product', requireAuth, ProductsController.createProduct);

adminApp.get('/products', requireAuth, ProductsController.index);
adminApp.get('/products/:id', requireAuth, ProductsController.show);
adminApp.post('/products/:id', requireAuth, ProductsController.update);
adminApp.post('/products/:id/delete', requireAuth, ProductsController.remove);

export default adminApp;
