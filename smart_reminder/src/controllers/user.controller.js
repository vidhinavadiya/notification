const UserRepository = require('../repositories/user.repository');
const UserService = require('../services/user.service');
const {
  successResponse,
  serverError,
  validationError
} = require('../helpers/response');

class UserController {

    //register
  static async register(req, res) {
    try {
        const { username, email, password, role, timezone } = req.body;
        //check existing email
        const existing = await UserRepository.getUserByEmail(email);
        if (existing) {
            return validationError ({
                success: false,
                message: 'email already existing..!'
            });
        };
        const result = await UserService.registerUser({
            username, 
            email, 
            password, 
            role, 
            timezone
        });
        return successResponse ({
            success: true,
            message: 'user registered successfully',
            data: result
        });
    } catch (error) {
        console.error(error);
        return serverError ({
            success: false,
            error: error.message
        });
    }
  }

  //login
  static async login(req, res) {
    try {
        const { email, password } = req.body;
        const result = await UserService.loginUser({
            email, 
            password
        });
        return successResponse ({
            success: true,
            message: 'login successfully',
            data: result
        });
    } catch (error) {
        console.error(error);
        return serverError ({
            success: false,
            error: error.message 
        });
    }
  }

  //get all user
  static async getAllUsers(req, res) {
    try {
        const users = await UserService.getAllUsers();
        return successResponse ({
            success: true,
            data: users
        });
    } catch (error) {
        console.error(error);
        return serverError ({
            success: false,
            error: error.message
        });
    }
  }

  //get user by id
  static async getUserById(req, res) {
    try {
        const { id } = req.params;
        const user = await UserService.getUserById(id);
        return successResponse ({
            success: true,
            data: user
        });
    } catch (error) {
        console.error(error);
        return serverError ({
            success: false,
            message: error.message
        });
    }
  }

  //update user
  static async updateUser(req, res) {
    try {
        const { id } = req.params;
        const updatedUser = await UserService.updateUser(id, req.body);
        return successResponse ({
            success: true,
            message: 'user updated successfully',
            data: updatedUser
        });
    } catch (error) {
        console.error(error);
        return serverError ({
            success: false,
            error: error.message
        });
    }
  }

  //delete user
  static async deleteUser(req, res) {
    try {
        const { id } = req.params;
        await UserService.deleteUser(id);
        return successResponse ({
            success: true,
            message: 'user deleted successfully'
        });
    } catch (error) {
        console.error(error);
        return serverError ({
            success: false,
            error: error.message
        });
    }
  }
}

module.exports = UserController;