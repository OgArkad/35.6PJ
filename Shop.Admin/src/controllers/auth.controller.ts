import { Request, Response } from 'express';

export const showLogin = (req: Request, res: Response): void => {
  if (req.session.authenticated) {
    res.redirect('/admin/products');
    return;
  }
  res.render('login', {
    layout: false,
    title: 'Login — Shop Admin',
    error: req.query.error || null,
  });
};

export const login = (req: Request, res: Response): void => {
  const { username, password } = req.body;
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin';

  if (username === adminUsername && password === adminPassword) {
    req.session.authenticated = true;
    res.redirect('/admin/products');
  } else {
    res.redirect('/admin/login?error=Invalid+credentials');
  }
};

export const logout = (req: Request, res: Response): void => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
};
