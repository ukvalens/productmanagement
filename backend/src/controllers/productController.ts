import { Request, Response } from 'express';
import { Product } from '../models/Product';

export const productController = {

  // CREATE
  createProduct: async (req: Request, res: Response): Promise<void> => {
    try {
      const product = await Product.create(req.body);
      res.status(201).json({
        success: true,
        message: 'Product created successfully!',
        data: product
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: 'Error creating product',
        error: error.message
      });
    }
  },

  // READ ALL
  getAllProducts: async (req: Request, res: Response): Promise<void> => {
    try {
      const products = await Product.find();
      res.status(200).json({
        success: true,
        count: products.length,
        data: products
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error fetching products',
        error: error.message
      });
    }
  },

  // READ ONE
  getProductById: async (req: Request, res: Response): Promise<void> => {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      res.status(200).json({ success: true, data: product });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: 'Invalid product ID',
        error: error.message
      });
    }
  },

  // UPDATE
  updateProduct: async (req: Request, res: Response): Promise<void> => {
    try {
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      if (!product) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Product updated successfully!',
        data: product
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: 'Error updating product',
        error: error.message
      });
    }
  },

  // DELETE
  deleteProduct: async (req: Request, res: Response): Promise<void> => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        res.status(404).json({ success: false, message: 'Product not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Product deleted successfully!'
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: 'Error deleting product',
        error: error.message
      });
    }
  }

};
