import * as productModel from './product.model';
import * as productRepository from './product.repository';
    
export const getAllProductsService = async (): Promise<productModel.Product[]> => {
  return productRepository.getAllProducts();
};

export const getProductByIdService = async (id: string): Promise<productModel.Product> => {
  return productRepository.getProductById(id);
};

export const createProductService = async (product: productModel.NewProduct): Promise<productModel.Product> => {
  return productRepository.createProduct(product);
};

export const updateProductService = async (product: productModel.ProductUpdate): Promise<productModel.Product> => {
  return productRepository.updateProduct(product);
};

export const deleteProductService = async (id: string): Promise<void> => {
  return productRepository.deleteProduct(id);
};

export const createInventoryLogService = async (inventoryLog: productModel.NewInventoryLog): Promise<productModel.InventoryLog> => {
  const newInventoryLog = await productRepository.createInventoryLog(inventoryLog);
  return newInventoryLog;   
};

export const updateInventoryLogService = async (inventoryLog: productModel.InventoryLogUpdate): Promise<productModel.InventoryLog> => {
  return productRepository.updateInventoryLog(inventoryLog);
};