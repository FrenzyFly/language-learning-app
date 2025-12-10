"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const Language_1 = __importDefault(require("./Language"));
class Lesson extends sequelize_1.Model {
}
Lesson.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    titleRu: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    titleEn: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    type: {
        type: sequelize_1.DataTypes.ENUM('grammar', 'vocabulary'),
        allowNull: false,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    languageId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'languages',
            key: 'id',
        },
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    sequelize: database_1.default,
    tableName: 'lessons',
});
// Определение связей
Lesson.belongsTo(Language_1.default, { foreignKey: 'languageId' });
Language_1.default.hasMany(Lesson, { foreignKey: 'languageId' });
exports.default = Lesson;
