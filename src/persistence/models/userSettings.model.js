import { DataTypes } from "sequelize";
import { sequelize } from "../database/database.js";
import { User } from './user.model.js';

export const UserSettings = sequelize.define("UserSettings", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false,
  },
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  emailNotifications: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  pushNotifications: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  dailyTipNotifications: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  courseReminders: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  theme: {
    type: DataTypes.STRING,
    defaultValue: 'light',
  },
  language: {
    type: DataTypes.STRING,
    defaultValue: 'es',
  },
  fontSize: {
    type: DataTypes.STRING,
    defaultValue: 'medium',
  },
  profilePublic: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  showInRanking: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  shareProgress: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  dailyGoalMinutes: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  reminderTime: {
    type: DataTypes.STRING,
    defaultValue: '08:00',
  },
  difficultyLevel: {
    type: DataTypes.STRING,
    defaultValue: 'normal',
  },
  preferredTopics: {
    type: DataTypes.JSON, // Cambiar de ARRAY a JSON para compatibilidad con MySQL
    defaultValue: [], // Array vacío por defecto
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
});

UserSettings.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});
User.hasOne(UserSettings, {
  foreignKey: 'userId',
  as: 'settings',
  onDelete: 'CASCADE',
});
