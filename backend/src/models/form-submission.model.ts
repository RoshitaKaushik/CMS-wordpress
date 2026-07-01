import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class FormSubmission extends Model {
  public id!: string;
  public formId!: string;
  public data!: any; // The submitted values
  public ipAddress!: string;
}

FormSubmission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    formId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    data: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'form_submissions',
    timestamps: true,
  }
);
