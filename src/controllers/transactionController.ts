import Cart from "../models/Cart";
import Product from "../models/Product";
import ProductTransaction from "../models/ProductTransaction";
import Transaction from "../models/Transactions"
import User from "../models/User"
import {Response, Request} from "express-serve-static-core";

interface TransactionRequest {
    total : number,
    bayar : number,
    kembalian : number,
    user_id : number,
}

export const getAllTransaction = async (req : Request<{},{},{},{id: string}>, res : Response) => {
    try {
        const userId = req.user?.id as number;
        const {id} = req.query;
        let transactions: Transaction[];
        if(!id) {
            transactions = await Transaction.findAll({
                attributes: {exclude: ["user_id"]},
                include:[{
                    model: User, 
                    attributes: ["name"]
                }],
                where: {user_id: userId}
                
            });
        } else {
            transactions = await Transaction.findAll({
                attributes: {exclude: ["user_id"]},
                include:[{
                    model: User, 
                    attributes: ["name"]
                }],
                where: { id: Number(id)}
            });
        }
        const statsCount = await Transaction.count({where:{user_id : userId}});
        const statsTotal = await Transaction.sum("total",{where:{user_id : userId}});
        const statsHighest = await Transaction.max("total", {where:{user_id : userId}});
        const statsLowest = await Transaction.min("total", {where:{user_id : userId}});

        res.status(200).json({
            status:"success",
            data: transactions,
            stats: {
                count: statsCount,
                total: statsTotal,
                highest: statsHighest,
                lowest: statsLowest
            }
        })
        
    } catch (err) {
        res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }
    
}

export const createTransactions = async (req : Request<{},{},TransactionRequest>, res : Response) => {
    try {
        const userId = req.user?.id as number;
        const cart = await Cart.findAll({
            where: {user_id: userId},
            include: {model: Product, as : "product"}
        });

        const product_ids: number[] = cart.map((item) => item.product_id);

        const products = await Product.findAll({
            where: {
                id: product_ids
            }
        });

        const product_map = new Map<number, number>(products.map(item=>[item.id, item.stock]));
        
        cart.forEach((cart_product) => {
            if(!product_map.get(cart_product.product_id)! || product_map.get(cart_product.product_id)! < cart_product.quantity) {
                throw new Error("Your requested quantity is unavailable!");
            }
        });

        const body: TransactionRequest = {
            total : 0,
            bayar : req.body.bayar,
            kembalian : req.body.kembalian,
            user_id : req.user?.id as number,
        }
        
        const transaction = await Transaction.create(body);

        for (const data of cart) {
            await ProductTransaction.create({
                product_id: data.product_id,
                transaction_id: transaction.id,
                quantity: data.quantity,
                price: data.product?.price as number
            });

            await transaction.increment("total", {by: data.quantity * data.product?.price! as number});
            await Product.decrement("stock", {where: {id: data.product_id}, by: data.quantity});
        };

        await Cart.destroy({where : {user_id: userId}})

        res.status(200).json({
            status:"success",
            message: "Transaction successfully created!"
        })
    } catch (err) {
        res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }
   

}

export const getProductTransactionDetail = async (req : Request<{transactionId:string}>, res: Response) => {
    try {
        const transactionId = req.params.transactionId;
        const productTransaction = await ProductTransaction.findAll({
            where: {
                transaction_id: Number(transactionId)
            },
            include: [{model: Product}, {model: Transaction}],
        });
        res.status(200).json({
            status:"success",
            data: productTransaction
        })
    } catch (err) {
         res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }

}