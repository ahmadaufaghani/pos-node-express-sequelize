import {
    CreationOptional,
    InferAttributes,
    InferCreationAttributes,
} from "sequelize";

import bcrypt from "bcrypt";

import {
    AllowNull,
    BeforeCreate,
    BeforeUpdate,
    Column, 
    CreatedAt,
    DataType,
    IsEmail,
    HasMany,
    Model,
    Table,
    Unique,
    UpdatedAt,
    BelongsTo,
    HasOne
} from "sequelize-typescript";
import Product from "./Product";
import Cart from "./Cart";
import Transaction from "./Transactions";
import ProductTransaction from "./ProductTransaction";

@Table({
    tableName: "users",
    modelName: "User"
})

export default class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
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
    @IsEmail
    @Unique
    @Column
    set email(value: string) {
        this.setDataValue("email", value ? value.toLowerCase(): value);
    }

    @AllowNull(false)
    @Column
    declare password: string;

    @CreatedAt
    declare created_at: CreationOptional<Date>;

    @UpdatedAt
    declare updated_at: CreationOptional<Date>;

    @BeforeCreate
    @BeforeUpdate
    static async hashPassword(instance: User) {
        if(instance.password && (instance.changed("password") || instance.isNewRecord)) {
            instance.password = await bcrypt.hash(instance.password, 12);
        }
    }

    @HasMany(()=>Product)
    declare product?: InferAttributes<Product>[];

    @HasMany(()=>Cart)
    declare cart?: InferAttributes<Cart>[];

    @HasMany(()=>Transaction)
    declare transaction?:InferAttributes<Transaction>[];


    toJSON(): any
    {
        return {
            ...this.get(),
            password: undefined,
            created_at: undefined,
            updated_at: undefined,
        }
    }
}