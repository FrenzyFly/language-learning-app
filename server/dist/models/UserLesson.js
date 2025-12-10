"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = __importDefault(require("./User"));
const Lesson_1 = __importDefault(require("./Lesson"));
class UserLesson extends sequelize_1.Model {
}
UserLesson.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id',
        },
    },
    lessonId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'lessons',
            key: 'id',
        },
    },
    completed: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
}, {
    sequelize: database_1.default,
    tableName: 'user_lessons',
});
// Определение связей
UserLesson.belongsTo(User_1.default, { foreignKey: 'userId' });
User_1.default.hasMany(UserLesson, { foreignKey: 'userId' });
UserLesson.belongsTo(Lesson_1.default, { foreignKey: 'lessonId' });
Lesson_1.default.hasMany(UserLesson, { foreignKey: 'lessonId' });
exports.default = UserLesson;
