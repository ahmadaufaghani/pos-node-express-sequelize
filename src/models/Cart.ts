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
    UpdatedAt
} from "sequelize-typescript";
import User from "./User";
import Product from "./Product";

@Table({
    tableName: "carts",
    modelName: "Cart"
})

export default class Cart extends Model<InferAttributes<Cart>, InferCreationAttributes<Cart>> {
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

    @ForeignKey(() => User)
    @Column({
        type: DataType.INTEGER,
    })
    declare user_id: number;

    @AllowNull(false)
    @Column
    declare quantity: number;

    @BelongsTo(()=>Product)
    declare product?: InferAttributes<Product>;

    @BelongsTo(()=>User)
    declare user?: InferAttributes<User>;

    @CreatedAt
    declare created_at: CreationOptional<Date>;

    @UpdatedAt
    declare updated_at: CreationOptional<Date>;
}