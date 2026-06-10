import express from "express";
import {getCart, createCart, updateCart, deleteCart} from "../controllers/cartController";
import {protect} from "../controllers/userController";

const router = express.Router();

router.
    route("/")
    .get(protect, getCart)
    .post(protect, createCart)

router.
    route("/:cartId")
    .patch(protect, updateCart)
    .delete(protect, deleteCart)

export default router;