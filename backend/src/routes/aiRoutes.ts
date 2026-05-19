import express from 'express';
import { chatWithAI } from '../controllers/aiController';
const router = express.Router();

router.post('/chat', chatWithAI);

// Keep the old analyze route for backward compatibility if needed, or refactor it
router.post('/analyze', chatWithAI); 

export default router;
