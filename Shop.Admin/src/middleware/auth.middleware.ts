import { Request, Response, NextFunction } from 'express';

export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
  if (req.session.authenticated) {
    next();
  } else {
    res.redirect('/admin/login');
  }
};
