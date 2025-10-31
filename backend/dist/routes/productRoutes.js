"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../controllers/productController");
const router = (0, express_1.Router)();
// CRUD Routes
router.post('/', productController_1.productController.createProduct); // CREATE
router.get('/', productController_1.productController.getAllProducts); // READ ALL
router.get('/:id', productController_1.productController.getProductById); // READ ONE
router.put('/:id', productController_1.productController.updateProduct); // UPDATE
router.delete('/:id', productController_1.productController.deleteProduct); // DELETE
exports.default = router;
