import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

interface LanguageAttributes {
  id: number;
  code: string;
  name: string;
  nameRu: string;
  nameEn: string;
}

interface LanguageCreationAttributes {
  code: string;
  name: string;
  nameRu: string;
  nameEn: string;
}

class Language extends Model<LanguageAttributes, LanguageCreationAttributes> implements LanguageAttributes {
  public id!: number;
  public code!: string;
  public name!: string;
  public nameRu!: string;
  public nameEn!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Language.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nameRu: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nameEn: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'languages',
  }
);

export default Language; 