import { Router } from 'express';
import * as ProductsController from './product.controller.ts';

const router = Router();
router.route('/products').get(ProductsController.readProducts);
router.route('/products/:type').get(ProductsController.readProductsByType);
router.route('/products/title/:search').get(ProductsController.readProductByTitleSearch);
router.route('/products').post(ProductsController.createProduct);
router.route('/products').put(ProductsController.updateProduct);
router.route('/products/:productId').delete(ProductsController.deleteProduct);

export default router;