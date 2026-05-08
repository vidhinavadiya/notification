const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserRepository = require('../repositories/user.repository');

class UserService {
  //register user
  static async registerUser(data) {
    const { username, email, password, role, timezone } = data;
    //password hashed
    const hashedPassword = await bcrypt.hash(password, 10);
    //create user
    const user = await UserRepository.createUser({
        username,
        email,
        password: hashedPassword,
        role,
        timezone
    });
    //generate token
    const token = jwt.sign({
      id: user.id, role: user.role
    }, process.env.JWT_SECRET, { expiresIn: '7d' });
    //update database token 
    await UserRepository.updateUser(user.id, { deviceToken: token });
    return { user, token };
  }
  
  //login
  static async loginUser(data) {
    const { email, password } = data;
    const user = await UserRepository.getUserByEmail(email);
    if (!user) {
        throw new Error("invalid email");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("invalid password");
    }
    const token = jwt.sign({
        id: user.id, role: user.role
    }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return { user, token };
  }

  //get all user
  static async getAllUsers() {
    return await UserRepository.getAllUsers();
  }

  //get user by id
  static async getUserById(id) {
    const user = await UserRepository.getUserById(id);
    if (!user) {
        throw new Error("user not found");
    }
    return { user };
  }

  //update user
  static async updateUser(id, data) {
    // password update handle
    if (data.password) {
        data.password = await bcrypt.hash(data.password, 10);
    }
    const user = await UserRepository.getUserById(id);
    if (!user) {
        throw new Error("user not found");
    }
    return await UserRepository.updateUser(id, data);
  }

  //delete user
  static async deleteUser(id) {
    return await UserRepository.deleteUser(id);
  }
}

module.exports = UserService;