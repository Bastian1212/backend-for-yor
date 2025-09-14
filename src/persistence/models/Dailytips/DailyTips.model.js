import { DataTypes } from "sequelize";
import { sequelize } from "../../database/database.js";
import { DailyTipViews } from './DailyTipViews.model.js';

export const DailyTips = sequelize.define("DailyTips", {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.JSON, // Cambiar de TEXT a JSON para contenido estructurado
        allowNull: false,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    imageUrl: {
        type: DataTypes.STRING,
        allowNull: true, // Optional field for image URL
    },
    difficulty: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    tags: {
        type: DataTypes.JSON, // Cambiar de ARRAY a JSON para compatibilidad con MySQL
        allowNull: true, // Optional field for tags
        defaultValue: [], // Array vacío por defecto
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW, // Automatically set to current date and time
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW, // Automatically set to current date and time
    },
}, {
    timestamps: true, // Enable createdAt and updatedAt fields
    tableName: 'dailyTips', // Custom table name
    hooks: {
        beforeCreate: (dailyTip) => {
            dailyTip.id = `tip-${Date.now()}`; // Generate a unique ID for each tip
        },
        beforeUpdate: (dailyTip) => {
            dailyTip.updatedAt = new Date(); // Update the timestamp on update
        },
    },
});



// Relaciones
DailyTips.hasMany(DailyTipViews, {
    foreignKey: 'tipId',
    as: 'views',
    onDelete: 'CASCADE',
});

DailyTipViews.belongsTo(DailyTips, {
    foreignKey: 'tipId',
    as: 'tip',
});
