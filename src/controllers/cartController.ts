import Cart from "../models/Cart";
import Product from "../models/Product";
import User from "../models/User";
import {Response, Request} from "express-serve-static-core";

interface CartRequest {
    product_id : number,
    user_id : number,
    quantity : number,
    price : number
}

export const getCart = async (req:Request, res:Response) => {
    try {
        const userId = req.user?.id as number;
        const carts = await Cart.findAll({
            where : {user_id: userId }, 
            include:[
                {model: Product, attributes: ["name","price",]},
                {model: User, attributes: ["name"]}],
                attributes : {
                    exclude:["product_id", "user_id"]
                }
        });
        res.status(200).json({
            status:"success",
            data:carts
        });
    } catch (err) {
        res.status(500).json({
            status:"error",
            message: (err as Error).message
        });
    }
}

export const createCart = async (req:Request<{},{},CartRequest>, res:Response) => {
    try {
        const userId = req.user?.id as number;
        const body = req.body;
        body.user_id = userId;
        const checkProduct = await Cart.findOne({where: {product_id: body.product_id}});
        if(!checkProduct) {
            const cart = await Cart.create(body);
    
            res.status(200).json({
                status:"success",
                data:cart
            });
        } else {
            const cart = await Cart.increment("quantity", {by:1, where:{id:checkProduct.id}});
            res.status(200).json({
                status:"success",
                message:"Quantity successfully added!"
            });
        }
    } catch (err) {
        res.status(500).json({
            status:"error",
            message: (err as Error).message
        });
    }
}

export const updateCart = async (req:Request<{cartId : string},{},CartRequest>, res:Response) => {
    try {
        const cartId = req.params.cartId;
        const body = req.body;
        const cart = await Cart.findOne({where: {id: Number(cartId)}});
        cart!.quantity = body.quantity;
        cart?.save();
        res.status(200).json({
            status:"success",
            data:cart
        });
    } catch (err) {
        res.status(500).json({
            status:"error",
            message: (err as Error).message
        });
    }
}


export const deleteCart = async (req:Request<{cartId : string},{},CartRequest>, res:Response) => {
    try {
        const cartId = req.params.cartId;
        const body = req.body;
        const cart = await Cart.destroy({where: {id: Number(cartId)}});
       
        res.status(204).json();
    } catch (err) {
        res.status(500).json({
            status:"error",
            message: (err as Error).message
        });
    }
}