import { Router } from 'express';
import { getAllProductsController, getProductByIdController, createProductController, updateProductController, deleteProductController } from './product.controller';
import { asyncHandler } from '../../common/utils/asyncHandler';

const router = Router();
router.get('/', asyncHandler(getAllProductsController));
router.get('/:id', asyncHandler(getProductByIdController));
router.post('/', asyncHandler(createProductController));
router.put('/:id', asyncHandler(updateProductController));
router.delete('/:id', asyncHandler(deleteProductController));

export default router;