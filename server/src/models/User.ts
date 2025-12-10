import { Model, DataTypes } from 'sequelize';
import bcrypt from 'bcrypt';
import sequelize from '../config/database';

interface UserAttributes {
  id: number;
  email: string;
  username: string;
  password: string;
  selectedLanguage?: string;
  darkTheme: boolean;
  interfaceLanguage: string;
}

interface UserCreationAttributes {
  email: string;
  username: string;
  password: string;
  selectedLanguage?: string;
  darkTheme?: boolean;
  interfaceLanguage?: string;
}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public email!: string;
  public username!: string;
  public password!: string;
  public selectedLanguage!: string;
  public darkTheme!: boolean;
  public interfaceLanguage!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Метод для проверки пароля
  public async comparePassword(candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    selectedLanguage: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
    darkTheme: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    interfaceLanguage: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'ru',
    },
  },
  {
    sequelize,
    tableName: 'users',
    hooks: {
      beforeCreate: async (user: User) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user: User) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
    },
  }
);

export default User; 