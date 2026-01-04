import { Router } from 'express';
import { getExpenses,addExpense,getTodayExpenses } from '../controllers/expense.controller';
import { protectRoute } from '../middleware/auth.middleware';

const router = Router();
router.use(protectRoute);

router.get('/', getExpenses);
router.post('/add', addExpense);
router.get('/today', getTodayExpenses);

export default router;