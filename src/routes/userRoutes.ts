import express from "express";
import {protect, register, getUserById, updateUser, login} from "../controllers/userController";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router
    .route('/:userId')
    .get(protect, getUserById)
    .patch(updateUser)

export default router;