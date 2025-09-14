import { DataTypes } from "sequelize";
import { sequelize } from "../../database/database.js";

export const PhishingRequest = sequelize.define("PhishingRequest", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false,
  },
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
    // Si tienes la relación, puedes agregar references aquí
    // references: { model: 'Users', key: 'id' }
  },
  imagePath: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: "Ruta donde se almacena la imagen subida"
  },
  aiResponse: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  requestedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    comment: "Fecha y hora de la consulta"
  }
}, {
    timestamps: true,
  indexes: [
    {
      fields: ["userId", "requestedAt"]
    }
  ]
});