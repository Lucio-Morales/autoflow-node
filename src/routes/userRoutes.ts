import { Router } from 'express';
import { login, register } from '../controllers/userController';
import { authenticate, requireRole } from '../middlewares/auth';

const router = Router();

// Público
router.post('/register', register);
router.post('/login', login);

// Ejemplos de rutas protegidas:
router.get('/me', authenticate, (req, res) => {
  // @ts-ignore — si usas AuthRequest en el handler evitás el ignore
  res.json({ user: req.user });
});

router.get('/admin-only', authenticate, requireRole(['admin']), (req, res) => {
  res.json({ ok: true, message: 'Solo admins' });
});

export default router;
