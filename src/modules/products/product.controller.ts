import { Request, Response, NextFunction } from 'express';
import * as productService from './product.service';
import * as productModel from './product.model';
import { AppError } from '../../common/errors/AppError';
import { ErrorCode } from '../../common/errors/errorCodes';
import { successResponse } from '../../common/utils/response';
    
export const getAllProductsController = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  const products = await productService.getAllProductsService();
  if (products.length === 0) {
    return next(new AppError(ErrorCode.PRODUCT_NOT_FOUND, 'No products found'));
  }
  successResponse(res, products);
};

export const getProductByIdController = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const product = await productService.getProductByIdService(req.params.id);
  if (!product) {
    return next(new AppError(ErrorCode.PRODUCT_NOT_FOUND, 'Product not found'));
  }
  successResponse(res, product);
};

export const createProductController = async (req: Request<{}, any, productModel.NewProduct>, res: Response, _next: NextFunction): Promise<void> => {
  const product = await productService.createProductService(req.body);
  successResponse(res, product);
};

export const updateProductController = async (req: Request<{ id: string }, any, productModel.ProductUpdate>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await productService.getProductByIdService(req.params.id))) {
    return next(new AppError(ErrorCode.PRODUCT_NOT_FOUND, 'Product not found'));
  }
  const product = await productService.updateProductService({ ...req.body, id: Number(req.params.id) });
  successResponse(res, product);
};  

export const deleteProductController = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await productService.getProductByIdService(req.params.id))) {
    return next(new AppError(ErrorCode.PRODUCT_NOT_FOUND, 'Product not found'));
  }
  await productService.deleteProductService(req.params.id);
  successResponse(res, { message: 'Product deleted successfully' });
};

export const createInventoryLogController = async (req: Request<{}, any, productModel.NewInventoryLog>, res: Response, _next: NextFunction): Promise<void> => {
  const inventoryLog = await productService.createInventoryLogService(req.body);
  successResponse(res, inventoryLog);
};

export const updateInventoryLogController = async (req: Request<{ id: string }, any, productModel.InventoryLogUpdate>, res: Response, next: NextFunction): Promise<void> => {
  if(!(await productService.getProductByIdService(req.params.id))) {
    return next(new AppError(ErrorCode.ORDER_NOT_FOUND, 'Order not found'));
  }
  const inventoryLog = await productService.updateInventoryLogService({ ...req.body, id: Number(req.params.id) });
  successResponse(res, inventoryLog);
};
