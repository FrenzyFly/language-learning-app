"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = __importDefault(require("./User"));
const Word_1 = __importDefault(require("./Word"));
class UserWord extends sequelize_1.Model {
}
UserWord.init({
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
    wordId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'words',
            key: 'id',
        },
    },
    status: {
        type: sequelize_1.DataTypes.ENUM('learning', 'mastered'),
        allowNull: false,
        defaultValue: 'learning',
    },
}, {
    sequelize: database_1.default,
    tableName: 'user_words',
    indexes: [
        {
            unique: true,
            fields: ['userId', 'wordId'],
        },
    ],
});
// Определение связей
UserWord.belongsTo(User_1.default, { foreignKey: 'userId' });
User_1.default.hasMany(UserWord, { foreignKey: 'userId' });
UserWord.belongsTo(Word_1.default, { foreignKey: 'wordId' });
Word_1.default.hasMany(UserWord, { foreignKey: 'wordId' });
exports.default = UserWord;
