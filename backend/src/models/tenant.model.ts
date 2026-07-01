import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Tenant extends Model {
  public id!: string;
  public name!: string;
  public domain!: string;
  public brandSettings!: any;
  public isActive!: boolean;
}

Tenant.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    domain: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    brandSettings: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'tenants',
    timestamps: true,
  }
);
