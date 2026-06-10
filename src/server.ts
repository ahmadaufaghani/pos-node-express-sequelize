import express, {Response, Request} from "express";
import cors from "cors";
import morgan from "morgan";
import "./db/sequelize";
import UserRouter from "./routes/userRoutes";
import ProductRouter from "./routes/productRoutes";
import CartRouter from "./routes/cartRoutes";
import TransactionRouter from "./routes/transactionRoutes";

const app = express();

app.use(cors());
app.use(morgan("tiny"));

app.use(express.json());

app.use(express.static("./images"));

app.use("/api/users", UserRouter);
app.use("/api/products", ProductRouter);
app.use("/api/carts", CartRouter);
app.use("/api/transactions", TransactionRouter);

export default app;