import express from "express";
import {getProducts, createProduct, updateProduct, deleteProduct} from "../controllers/productController";
import {protect} from "../controllers/userController";
import upload from "../config/multer";

const router = express.Router();

router.
    route("/")
    .get(protect, getProducts)
    .post(protect, upload.single('file'), createProduct)

router
    .route('/:productId')
    .patch(protect, upload.single('file'), updateProduct)
    .delete(protect, deleteProduct)

export default router;