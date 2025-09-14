import { DataTypes } from "sequelize";
import { sequelize } from "../database.js";
import { User } from './user.model.js';

export const UserStats = sequelize.define("UserStats", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false,
  },
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  totalStudyTime: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Total study time in minutes
  },
  lessoncompleted: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Total lessons completed
},
 coursesCompleted: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Total courses completed
 },
 averageScore: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0, // Average score across all lessons
},
 gamerLessonsCompleted: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Total gamer lessons completed
  },
  totlaStars: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Total stars earned
  },
  perfectLessons: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Total perfect lessons completed
  },
  loginStreak: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Current login streak
 },
 maxLoginStreak: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Maximum login streak achieved
 },
 lastLoginDate: {
    type: DataTypes.DATE,
    allowNull: true, // Date of the last login
  },
  weeklyXP: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // XP earned in the current week
  },
  monthlyXP: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // XP earned in the current month
},
weeklyStudyTime: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Study time in the current week in minutes
},
monthlyStudyTime: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // Study time in the current month in minutes
  },
}, {
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
});

// Associations
UserStats.belongsTo(User,{
    foreignKey: 'userId',
    targetKey: 'id'
});
User.hasOne(UserStats, {
    foreignKey: 'userId',
    sourceKey: 'id'
});


