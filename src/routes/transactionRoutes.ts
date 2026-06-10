import express from "express";
import {getAllTransaction, createTransactions, getProductTransactionDetail} from "../controllers/transactionController"
import {protect} from "../controllers/userController";


const router = express.Router();

router.
    route("/")
    .get(protect, getAllTransaction)
    .post(protect, createTransactions)

router.
    route("/:transactionId")
    .get(protect, getProductTransactionDetail)

export default router;