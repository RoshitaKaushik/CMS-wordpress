import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class UserTenantRole extends Model {
  public id!: string;
  public userId!: string;
  public tenantId!: string;
  public roleId!: string;
}

UserTenantRole.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    roleId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'user_tenant_roles',
    timestamps: true,
  }
);
