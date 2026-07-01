import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Role extends Model {
  public id!: string;
  public name!: string;
  public permissions!: string[];
}

Role.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    permissions: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    sequelize,
    tableName: 'roles',
    timestamps: true,
  }
);
