import { DataTypes } from 'sequelize';
import {sequelize} from '../database/database.js';
// Asociación con PhishingRequest
import { PhishingRequest } from './phishingDetector/phishingRequests.model.js';
import crypto from 'crypto';

export const User = sequelize.define('Users', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => crypto.randomUUID(),
  },
  externalId: {
    type: DataTypes.STRING,
    allowNull: true, // Nullable for users who may not have an external ID
    unique: true, // <-- agrega esto

  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  avantar: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true, // Nullable for users who may not provide a phone number
  },
  emailVerified: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  level: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1, // Default level for new users
  },
  totalXp: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0, // Default XP for new users
  },
  currentXp: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0, // Default current XP for new users
  },
  xpToNext: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 100, // Default XP needed for next level
  },

  gems: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0, // Default gems for new users
  },
  hearts: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 5, // Default hearts for new users
  },
  maxHearts: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 5, // Default max hearts for new users
  },

  streak : {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0, // Default streak for new users
  },
  lastActivity: {
    type: DataTypes.DATE,
    allowNull: true, // Nullable for new users
  },
  rank: {
    type: DataTypes.ENUM('Novato Ciber', 'Ciber Experto', 'Ciber Maestro', 'Ciber Leyenda'),
    allowNull: false,
    defaultValue: 'Novato Ciber',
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
}, {
  timestamps: true,
});


User.hasMany(PhishingRequest, {
  foreignKey: 'userId',
  sourceKey: 'externalId',
  as: 'phishingRequests'
});
PhishingRequest.belongsTo(User, {
  foreignKey: 'userId',
  targetKey: 'externalId',
  as: 'user'
});

