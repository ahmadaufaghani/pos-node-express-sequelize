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
import ProductTransaction from "./ProductTransaction";


@Table({
    tableName: "transactions",
    modelName: "Transaction"
})

export default class Transaction extends Model<InferAttributes<Transaction>, InferCreationAttributes<Transaction>> {
    @Column({
        primaryKey: true,
        type: DataType.INTEGER,
        autoIncrement: true
    })
    declare id: CreationOptional<number>;

    @AllowNull(false)
    @Column
    declare total: number;

    @AllowNull(false)
    @Column
    declare bayar: number;

    @AllowNull(false)
    @Column
    declare kembalian: number;

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
    })
    declare user_id: number;

    @BelongsTo(()=>User)
    declare user?: InferAttributes<User>;

    @HasMany(()=>ProductTransaction)
    declare producttransaction?: InferAttributes<ProductTransaction>[];

    @CreatedAt
    declare created_at: CreationOptional<Date>;

    @UpdatedAt
    declare updated_at: CreationOptional<Date>;
}