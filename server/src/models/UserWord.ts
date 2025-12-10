import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import User from './User';
import Word from './Word';

interface UserWordAttributes {
  id: number;
  userId: number;
  wordId: number;
  status: 'learning' | 'mastered';
}

interface UserWordCreationAttributes {
  userId: number;
  wordId: number;
  status?: 'learning' | 'mastered';
}

class UserWord extends Model<UserWordAttributes, UserWordCreationAttributes> implements UserWordAttributes {
  public id!: number;
  public userId!: number;
  public wordId!: number;
  public status!: 'learning' | 'mastered';

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

UserWord.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    wordId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'words',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM('learning', 'mastered'),
      allowNull: false,
      defaultValue: 'learning',
    },
  },
  {
    sequelize,
    tableName: 'user_words',
    indexes: [
      {
        unique: true,
        fields: ['userId', 'wordId'],
      },
    ],
  }
);

// Определение связей
UserWord.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(UserWord, { foreignKey: 'userId' });

UserWord.belongsTo(Word, { foreignKey: 'wordId' });
Word.hasMany(UserWord, { foreignKey: 'wordId' });

export default UserWord; 