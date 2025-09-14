import { DataTypes } from 'sequelize';
import {sequelize} from '../database/database.js';
import {Instructor} from './instructor.model.js';

export const Course = sequelize.define('Course', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    modules_count: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    duration: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    level: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    instructor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Instructor,
            key: 'id',
        },
    },
    image_path: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    tableName: 'courses',
    timestamps: false,
});

Course.belongsTo(Instructor, { foreignKey: 'instructor_id', as: 'instructor' });


