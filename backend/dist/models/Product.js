"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const mongoose_1 = require("mongoose");
const productSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: [100, 'Product name cannot exceed 100 characters']
    },
    description: {
        type: String,
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative']
    },
    category: {
        type: String,
        required: [true, 'Product category is required']
        // NO ENUM RESTRICTION - accepts any string
    },
    stock: {
        type: Number,
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    sku: {
        type: String,
        required: [true, 'SKU is required'],
        unique: true,
        trim: true
    },
    brand: {
        type: String,
        trim: true
    },
    images: [{
            type: String
        }],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});
exports.Product = (0, mongoose_1.model)('Product', productSchema);
