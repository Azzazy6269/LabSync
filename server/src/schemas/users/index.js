const getAllUsersSchema = require('./getAllUsersSchema');
const getUserByIdSchema = require('./getUserByIdSchema');
const updateUserByIdSchema = require('./updateUserByIdSchema');
const deleteUserByIdSchema = require('./deleteUserByIdSchema');
const updateUserStatusSchema = require('./updateUserStatusSchema');
const createAdminSchema = require('./createAdminSchema');

module.exports = {
    getAllUsersSchema,
    getUserByIdSchema,
    updateUserByIdSchema,
    deleteUserByIdSchema,
    updateUserStatusSchema,
    createAdminSchema
};