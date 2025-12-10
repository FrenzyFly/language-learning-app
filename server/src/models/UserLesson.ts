import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import User from './User';
import Lesson from './Lesson';

interface UserLessonAttributes {
  id: number;
  userId: number;
  lessonId: number;
  completed: boolean;
}

interface UserLessonCreationAttributes {
  userId: number;
  lessonId: number;
  completed?: boolean;
}

class UserLesson extends Model<UserLessonAttributes, UserLessonCreationAttributes> implements UserLessonAttributes {
  public id!: number;
  public userId!: number;
  public lessonId!: number;
  public completed!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

UserLesson.init(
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
    lessonId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'lessons',
        key: 'id',
      },
    },
    completed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'user_lessons',
  }
);

// Определение связей
UserLesson.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(UserLesson, { foreignKey: 'userId' });

UserLesson.belongsTo(Lesson, { foreignKey: 'lessonId' });
Lesson.hasMany(UserLesson, { foreignKey: 'lessonId' });

export default UserLesson; 