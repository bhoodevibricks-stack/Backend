import express from 'express';
import { createBrick, getBricks, getBrickById, updateBrick, deleteBrick } from '../controller/bricksController.js';

const router = express.Router();

router.get('/', getBricks);
router.get('/:id', getBrickById);
router.post('/', createBrick);
router.put('/:id', updateBrick);
router.delete('/:id', deleteBrick);

export default router;


