import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import Language from './Language';

interface LessonAttributes {
  id: number;
  title: string;
  titleRu: string;
  titleEn: string;
  type: 'grammar' | 'vocabulary';
  content: string;
  languageId: number;
  order: number;
}

interface LessonCreationAttributes {
  title: string;
  titleRu: string;
  titleEn: string;
  type: 'grammar' | 'vocabulary';
  content: string;
  languageId: number;
  order: number;
}

class Lesson extends Model<LessonAttributes, LessonCreationAttributes> implements LessonAttributes {
  public id!: number;
  public title!: string;
  public titleRu!: string;
  public titleEn!: string;
  public type!: 'grammar' | 'vocabulary';
  public content!: string;
  public languageId!: number;
  public order!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Lesson.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    titleRu: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    titleEn: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('grammar', 'vocabulary'),
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    languageId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'languages',
        key: 'id',
      },
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'lessons',
  }
);

// Определение связей
Lesson.belongsTo(Language, { foreignKey: 'languageId' });
Language.hasMany(Lesson, { foreignKey: 'languageId' });

export default Lesson; 