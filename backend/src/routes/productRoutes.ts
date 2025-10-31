import { Router } from 'express';
import { productController } from '../controllers/productController';

const router = Router();

// CRUD Routes
router.post('/', productController.createProduct); // CREATE
router.get('/', productController.getAllProducts); // READ ALL
router.get('/:id', productController.getProductById); // READ ONE
router.put('/:id', productController.updateProduct); // UPDATE
router.delete('/:id', productController.deleteProduct); // DELETE

export default router;
