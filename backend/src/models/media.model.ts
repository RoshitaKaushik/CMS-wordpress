import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Media extends Model {
  public id!: string;
  public tenantId!: string;
  public filename!: string;
  public mimeType!: string;
  public size!: number;
  public url!: string;
  public folder!: string;
}

Media.init(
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
    filename: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mimeType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    folder: {
      type: DataTypes.STRING,
      defaultValue: '/',
    },
  },
  {
    sequelize,
    tableName: 'media',
    timestamps: true,
  }
);
