import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Form extends Model {
  public id!: string;
  public tenantId!: string;
  public name!: string;
  public schema!: any; // Form field definitions, validations, etc.
  public notificationEmails!: string[];
}

Form.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    schema: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    notificationEmails: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
  },
  {
    sequelize,
    tableName: 'forms',
    timestamps: true,
  }
);
