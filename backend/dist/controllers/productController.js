"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productController = void 0;
const Product_1 = require("../models/Product");
exports.productController = {
    // CREATE - Add new product
    createProduct: async (req, res) => {
        try {
            const productData = req.body;
            // Check if SKU already exists
            const existingProduct = await Product_1.Product.findOne({ sku: productData.sku });
            if (existingProduct) {
                res.status(400).json({
                    success: false,
                    message: 'Product with this SKU already exists'
                });
                return;
            }
            const product = await Product_1.Product.create(productData);
            res.status(201).json({
                success: true,
                message: 'Product created successfully',
                data: product
            });
        }
        catch (error) {
            res.status(400).json({
                success: false,
                message: 'Error creating product',
                error: error.message
            });
        }
    },
    // READ - Get all products
    getAllProducts: async (req, res) => {
        try {
            const products = await Product_1.Product.find().sort({ createdAt: -1 });
            res.status(200).json({
                success: true,
                count: products.length,
                data: products
            });
        }
        catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching products',
                error: error.message
            });
        }
    },
    // READ - Get single product by ID
    getProductById: async (req, res) => {
        try {
            const product = await Product_1.Product.findById(req.params.id);
            if (!product) {
                res.status(404).json({
                    success: false,
                    message: 'Product not found'
                });
                return;
            }
            res.status(200).json({
                success: true,
                data: product
            });
        }
        catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching product',
                error: error.message
            });
        }
    },
    // UPDATE - Update product
    updateProduct: async (req, res) => {
        try {
            const product = await Product_1.Product.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true
            });
            if (!product) {
                res.status(404).json({
                    success: false,
                    message: 'Product not found'
                });
                return;
            }
            res.status(200).json({
                success: true,
                message: 'Product updated successfully',
                data: product
            });
        }
        catch (error) {
            res.status(400).json({
                success: false,
                message: 'Error updating product',
                error: error.message
            });
        }
    },
    // DELETE - Delete product
    deleteProduct: async (req, res) => {
        try {
            const product = await Product_1.Product.findByIdAndDelete(req.params.id);
            if (!product) {
                res.status(404).json({
                    success: false,
                    message: 'Product not found'
                });
                return;
            }
            res.status(200).json({
                success: true,
                message: 'Product deleted successfully'
            });
        }
        catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error deleting product',
                error: error.message
            });
        }
    }
};
