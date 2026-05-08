const { User } = require('../database/models');

class UserRepository {
  //create
  static async createUser(data) {
    return await User.create(data);
  }
  //get by id
  static async getUserById(id) {
    return await User.findByPk(id);
  }
  //register and login
  static async getUserByEmail(email) {
    return await User.findOne({ 
      where: { email } 
    });
  }
  //get all user
  static async getAllUsers() {
    return await User.findAll();
  }
  //update user - get by id user
  static async updateUser(id, data) {
    await User.update(data, { 
      where: { id } 
    });
    return this.getUserById(id);
  }
  //delete user
  static async deleteUser(id) {
    return await User.destroy({ 
      where: { id } 
    });
  }
}

module.exports = UserRepository;