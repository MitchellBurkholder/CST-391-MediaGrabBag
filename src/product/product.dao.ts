import type { OkPacket } from 'mysql';
import { execute } from "../services/mysql.connector.ts";
import type { Product } from './product.model.ts';
import  { productQueries } from './product.queries.ts';

export const readProducts = async () => {
    return execute<Product[]>(productQueries.readProducts, []);
};

export const readProductsByType = async (type: string) => {
  return execute<Product[]>(productQueries.readProductsByType, [type]);
};

export const readProductsByTitleSearch = async (title: string) => {
  return execute<Product[]>(productQueries.readProductByTitleSearch, [title]);
};

export const readProductsById= async (productId: number) => {
  return execute<Product[]>(productQueries.readProductsById, [productId]);
};

export const createProduct = async (product: Product) => {
    return execute<OkPacket>(productQueries.createProduct, [product.type, product.title, product.ageRating, product.genre, product.date, product.publisherOrStudio]);
};

export const updateProduct = async (product: Product) => {
    return execute<OkPacket>(productQueries.updateProduct, [product.type, product.title, product.ageRating, product.genre, product.date, product.publisherOrStudio, product.productId]);
};

export const deleteProduct = async (productId: number) => {
     return execute<OkPacket>(productQueries.deleteProduct, [productId]);
};