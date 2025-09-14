import { DataTypes } from 'sequelize';
import { sequelize } from '../database/database.js';
import { Course } from './course.model.js';

export const Module = sequelize.define('Module', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    course_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Course,
            key: 'id',
        },
    },
    order: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    tableName: 'modules',
    timestamps: false,
});

Module.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });