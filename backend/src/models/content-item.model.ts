import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class ContentItem extends Model {
  public id!: string;
  public tenantId!: string;
  public contentTypeId!: string;
  public data!: any; // Actual JSON data
  public status!: 'draft' | 'review' | 'published' | 'archived';
  public authorId!: string;
}

ContentItem.init(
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
    contentTypeId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    data: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('draft', 'review', 'published', 'archived'),
      defaultValue: 'draft',
    },
    authorId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'content_items',
    timestamps: true,
  }
);
