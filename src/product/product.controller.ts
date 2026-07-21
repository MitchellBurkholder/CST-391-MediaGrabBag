import pkg from 'express';
const { Request, Response } = pkg;

import * as ProductDao from './product.dao.ts';
import type { OkPacket } from 'mysql';

export const readProducts: RequestHandler = async (req: Request, res: Response) => {
  try{
   

    let products;
    let productId = parseInt(req.query.productId as string);

    console.log('productId', productId);

    if(Number.isNaN(productId)){
      console.log('calling productdao', productId);
      products =  await ProductDao.readProducts();
    } else{
      products =  await ProductDao.readProductsById(productId);
    }

    res.status(200).json(
      products
    );
  } catch (error){
    console.error('[product.controller][readProducts][Error]');
    res.status(500).json({
     message: 'There was an error when fetching products' 
    });
    throw error;
  }
};

export const readProductsByType: RequestHandler = async (req: Request, res: Response) =>{
  try{
    const products = await ProductDao.readProductsByType(req.params.type);


    res.status(200).json(
      products
    );
  } catch (error){
    console.error('[product.controller][readProducts][Error]');
    res.status(500).json({
     message: 'There was an error when fetching products' 
    });
  }
}

export const readProductByTitleSearch: RequestHandler = async (req: Request, res: Response) =>{
  try{
    console.log('search', req.params.search);
    const products = await ProductDao.readProductsByTitleSearch('%' + req.params.search + '%');

    res.status(200).json(
      products
    );
  } catch (error){
    console.error('[product.controller][readProducts][Error]');
    res.status(500).json({
     message: 'There was an error when fetching a product' 
    });
  }
}

export const createProduct: RequestHandler = async (req: Request, res: Response) => {
  try{
    const okPacket: OkPacket = await ProductDao.createProduct(req.body);

    console.log('req.body', req.body);

    console.log('product', okPacket);

    res.status(200).json(
      okPacket
    );
  } catch (error) {
    console.error('[product.controller][createProduct][Error]', error);
    res.status(500).json({
      message: 'There was an error when writing the product'
    });
  }
}

export const updateProduct: RequestHandler = async (req: Request, res: Response) => {
  try{
    const okPacket: OkPacket = await ProductDao.updateProduct(req.body);

    console.log('req.body', req.body);

    console.log('product', okPacket);

    res.status(200).json(
      okPacket
    );
  } catch (error) {
    console.error('[product.controller][updateProduct][error]', error);
    res.status(500).json({
      message: 'There was an error when updating a product'
    });
  }
}

export const deleteProduct: RequestHandler = async (req: Request, res: Response) => {
  try{
    let productId = parseInt(req.params.productId as string);

    console.log('productId', productId);
    if(!Number.isNaN(productId)){
      const response = await ProductDao.deleteProduct(productId);

      res.status(200).json(
        response
      );
    } else {
      throw new Error("Integer expected for productId")
    }

  } catch (error) {
    console.error('[product.controller][deleteProduct][Error]', error);
    res.status(200).json({
       message: 'There was an error when deleting a product' 
    });
    
    
  }
}