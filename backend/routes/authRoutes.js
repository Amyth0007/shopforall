import express from 'express';
const router = express.Router();
import { register, login, getMe, switchRole } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/switch-role', protect, switchRole);

export default router;
