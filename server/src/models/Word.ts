import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import Language from './Language';
import Lesson from './Lesson';

interface WordAttributes {
  id: number;
  original: string;
  translation: string;
  translationRu: string;
  translationEn: string;
  pronunciation: string;
  languageId: number;
  lessonId: number;
}

interface WordCreationAttributes {
  original: string;
  translation: string;
  translationRu: string;
  translationEn: string;
  pronunciation: string;
  languageId: number;
  lessonId: number;
}

class Word extends Model<WordAttributes, WordCreationAttributes> implements WordAttributes {
  public id!: number;
  public original!: string;
  public translation!: string;
  public translationRu!: string;
  public translationEn!: string;
  public pronunciation!: string;
  public languageId!: number;
  public lessonId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Word.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    original: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    translation: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    translationRu: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    translationEn: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pronunciation: {
      type: DataTypes.STRING,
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
    lessonId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'lessons',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'words',
  }
);

// Определение связей
Word.belongsTo(Language, { foreignKey: 'languageId' });
Language.hasMany(Word, { foreignKey: 'languageId' });

Word.belongsTo(Lesson, { foreignKey: 'lessonId' });
Lesson.hasMany(Word, { foreignKey: 'lessonId' });

export default Word; 