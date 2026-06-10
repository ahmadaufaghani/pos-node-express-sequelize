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
import Product from "./Product";
import Transaction from "./Transactions";


@Table({
    tableName: "producttransaction",
    modelName: "ProductTransaction"
})

export default class ProductTransaction extends Model<InferAttributes<ProductTransaction>, InferCreationAttributes<ProductTransaction>> {
    @Column({
        primaryKey: true,
        type: DataType.INTEGER,
        autoIncrement: true
    })
    declare id: CreationOptional<number>;

    @ForeignKey(() => Product)
    @Column({
        type: DataType.INTEGER,
    })
    declare product_id: number;

    @ForeignKey(() => Transaction)
    @Column({
        type: DataType.INTEGER,
    })
    declare transaction_id: number;

    @AllowNull(false)
    @Column
    declare quantity: number;

    @AllowNull(false)
    @Column
    declare price: number;

    @BelongsTo(()=>Product)
    declare product?:InferAttributes<Product>

    @BelongsTo(()=>Transaction)
    declare transaction?:InferAttributes<Transaction>

    @CreatedAt
    declare created_at: CreationOptional<Date>;

    @UpdatedAt
    declare updated_at: CreationOptional<Date>;
}