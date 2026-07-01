import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Page extends Model {
  public id!: string;
  public tenantId!: string;
  public title!: string;
  public slug!: string;
  public pageData!: any; // JSON object containing key-value data to inject into HTML templates
  public status!: 'draft' | 'published' | 'archived';
  public authorId!: string;
}

Page.init(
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
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pageData: {
      type: DataTypes.JSON,
      defaultValue: {},
    },
    status: {
      type: DataTypes.ENUM('draft', 'published', 'archived'),
      defaultValue: 'draft',
    },
    authorId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'pages',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['tenantId', 'slug'] }
    ]
  }
);
