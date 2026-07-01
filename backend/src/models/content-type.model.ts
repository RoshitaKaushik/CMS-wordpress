import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class ContentType extends Model {
  public id!: string;
  public tenantId!: string;
  public name!: string;
  public slug!: string;
  public schema!: any; // JSON containing field definitions (type, validation)
  public isPublishable!: boolean;
}

ContentType.init(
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
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    schema: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    isPublishable: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'content_types',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['tenantId', 'slug'] }
    ]
  }
);
