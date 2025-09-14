import { DataTypes } from "sequelize";
import { sequelize } from "../../database/database.js";

export const DailyTipViews = sequelize.define("DailyTipViews", {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false,
    },
    userId: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    tipId: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    viewedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW, // Automatically set to current date and time
    },
}, {
    timestamps: true, // Enable createdAt and updatedAt fields
    tableName: 'dailyTipViews', // Custom table name

    }
);

import { DailyTips } from './DailyTips.model.js';

// Relación ya definida en DailyTips.model.js, pero se puede referenciar aquí también si es necesario