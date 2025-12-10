"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const Language_1 = __importDefault(require("./Language"));
const Lesson_1 = __importDefault(require("./Lesson"));
class Word extends sequelize_1.Model {
}
Word.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    original: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    translation: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    translationRu: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    translationEn: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    pronunciation: {
        type: sequelize_1.DataTypes.STRING,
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
    lessonId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'lessons',
            key: 'id',
        },
    },
}, {
    sequelize: database_1.default,
    tableName: 'words',
});
// Определение связей
Word.belongsTo(Language_1.default, { foreignKey: 'languageId' });
Language_1.default.hasMany(Word, { foreignKey: 'languageId' });
Word.belongsTo(Lesson_1.default, { foreignKey: 'lessonId' });
Lesson_1.default.hasMany(Word, { foreignKey: 'lessonId' });
exports.default = Word;
