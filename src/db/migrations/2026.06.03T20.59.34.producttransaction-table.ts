import { DataTypes, Sequelize } from 'sequelize';
import type { Migration } from '../../umzug';

export const up: Migration = async ({context:sequelize}) => {
    await sequelize.getQueryInterface().createTable("producttransaction", {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true
        },
        product_id: {
            type: DataTypes.INTEGER,
            references: {
                model:"products",
                key:"id"
            },
            onDelete: "CASCADE",
            onUpdate: "CASCADE",
        },
        transaction_id: {
            type: DataTypes.INTEGER,
            references: {
                model:"transactions",
                key:"id"
            },
            onDelete: "CASCADE",
            onUpdate: "CASCADE",
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        price: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
        }
    }
)};

export const down: Migration = async ({context:sequelize}) => {
    await sequelize.getQueryInterface().dropTable("producttransaction");
};
