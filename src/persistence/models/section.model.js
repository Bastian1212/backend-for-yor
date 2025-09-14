import { DataTypes } from 'sequelize';
import { sequelize } from '../database/database.js';
import { Module } from './module.model.js';

export const Section = sequelize.define('Section', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    module_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Module,
            key: 'id',
        },
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    image_path: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    image_caption: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    order: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    tableName: 'sections',
    timestamps: false,
});

Section.belongsTo(Module, { foreignKey: 'module_id', as: 'module' });