import {
    CreationOptional,
    InferAttributes,
    InferCreationAttributes
} from "sequelize";


import {
    AllowNull,
    BelongsTo,
    Column, 
    CreatedAt,
    DataType,
    Model,
    ForeignKey,
    Table,
    UpdatedAt,
    HasMany,
    HasOne
} from "sequelize-typescript";
import User from "./User";
import Cart from "./Cart";
import ProductTransaction from "./ProductTransaction";

@Table({
    tableName: "products",
    modelName: "Product"
})

export default class Product extends Model<InferAttributes<Product>, InferCreationAttributes<Product>> {
    @Column({
        primaryKey: true,
        type: DataType.INTEGER,
        autoIncrement: true
    })
    declare id: CreationOptional<number>;

    @AllowNull(false)
    @Column
    declare name: string;

    @AllowNull(false)
    @Column
    declare price: number;

    @AllowNull(false)
    @Column
    declare stock: number;

    @AllowNull(false)
    @Column
    declare file: string;

    
    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
    })
    declare user_id: number;

    @BelongsTo(()=>User)
    declare user?: InferAttributes<User>;

    @HasMany(()=>Cart)
    declare cart?: InferAttributes<Cart>[];

    @HasMany(()=>ProductTransaction)
    declare producttransaction?: InferAttributes<ProductTransaction>[];

    @CreatedAt
    declare created_at: CreationOptional<Date>;

    @UpdatedAt
    declare updated_at: CreationOptional<Date>;
}