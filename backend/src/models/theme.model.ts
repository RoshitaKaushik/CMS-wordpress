import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Theme extends Model {
  public id!: string;
  public tenantId!: string | null; // null if it's a global theme
  public name!: string;
  public layoutHtml!: string; // Deprecated: We now extract full themes to /public
  public settings!: any; // JSON { templates: string[], colors: ... }
  public isDefault!: boolean;
}

Theme.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    layoutHtml: {
      type: DataTypes.TEXT('long'),
      allowNull: true,
    },
    settings: {
      type: DataTypes.JSON,
      defaultValue: {},
    },
    isDefault: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'themes',
    timestamps: true,
  }
);
