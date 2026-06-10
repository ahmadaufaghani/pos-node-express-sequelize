import Product from "../models/Product";
import {Response, Request} from "express-serve-static-core";
import User from "../models/User";
import  sequelize  from "sequelize";
import ProductTransaction from "../models/ProductTransaction";


interface ProductRequest {
    name : string,
    price: number,
    stock: number,
    file : string,
    user_id: number
}


export const getProducts = async (req:Request<{},{},{}, {productName: string}>, res:Response) => {
    try {
        const Op = sequelize.Op;
        const userId = req.user?.id;
        const {productName} = req.query;
        console.log(productName);
        let products;
        if(!productName) {
            products = await Product.findAll({include: [{model: User, as: "user", attributes:['name']}], where: {user_id: userId}});
        } else {
            products = await Product.findAll({include: [{model: User, as: "user", attributes:['name']}], where: {
                user_id: userId, 
                name: {
                    [Op.like]: `%${productName}%`
                }
            }});
        }
        const statsTotal = await Product.count({where: {user_id: userId}});
        const statsLowStock = await Product.min("stock",{where: {user_id: userId}});
        const statsHighestPrice = await Product.max("price", {where: {user_id: userId}});
        const statsLowestPrice = await Product.min("price", {where: {user_id: userId}});
        res.status(200).json({
            status:"success",
            data: products,
            stats: {
                total: statsTotal,
                lowStock: statsLowStock,
                highestPrice: statsHighestPrice,
                lowestPrice: statsLowestPrice
            }
        });  
    } catch (err) {
        res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }
   
}

export const createProduct = async (req:Request<{},{},ProductRequest>, res:Response) => {
    try {
        const userId = req.user?.id as number;
        const body = req.body;
        const file = req.file?.filename as string;
        body.file = file;
        body.user_id = userId;

        if(!body.name || !body.price || !body.stock) {
            return res.status(400).json({
                status:"error",
                message:"Please enter the product details!"
            });
        }
        const products = await Product.create(body);
        
        res.status(200).json({
            "status":"success",
            "data": products
        });
    }
    catch(err) {
        res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }
}

export const updateProduct = async (req:Request<{productId: string},{},ProductRequest>, res:Response) => {
    try {
        const productId = req.params.productId;
        const body = req.body;
        const file = req.file?.filename as string;
        body.file = file;

        const product = await Product.findOne({where: {id: Number(productId)}});

        if(body.name) {
            product!.name = body.name;
        }
        if(body.price) {
            product!.price = body.price;
        }
        if(body.stock) {
            product!.stock = body.stock;
        }
        if(body.file) {
            product!.file = body.file;
        }

        product?.save();

        res.status(200).json({
            "status":"success",
            "data": product
        });
    }
    catch(err) {
        res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }
}

export const deleteProduct = async (req:Request<{productId: string},{},ProductRequest>, res:Response) => {
    try {
        const productId = req.params.productId;
        const checkProductTransaction = await ProductTransaction.findOne({where: {product_id: productId}});
        if(!checkProductTransaction) {
            const product = await Product.destroy({where: {id: Number(productId)}});
            res.status(204).json();
        } else {
            throw new Error("Product couldn't be deleted and will cause constraint issue!");
        }
    } catch (err) {
        res.status(500).json({
            "status":"error",
            "message": (err as Error).message
        }); 
    }
}