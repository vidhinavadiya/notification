const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');
const {
  userAuth,
  adminAuth,
  commonAuth
} = require('../middlewares/role.middleware');

    router.post(
        '/register',
        async (req, res) => {
            const result = await UserController.register(req);
            res.status(result.status).send(result); 
        }
    );

    router.post(
        '/login',
        async (req, res) => {
            const result = await UserController.login(req);
            res.status(result.status).send(result);
        }
    );

    router.get(
        '/all',
        adminAuth,
        async (req, res) => {
            const result = await UserController.getAllUsers(req);
            res.status(result.status).send(result);
        }
    );

    router.get(
        '/all/:id',
        adminAuth,
        async (req, res) => {
            const result = await UserController.getUserById(req);
            res.status(result.status).send(result);
        }
    );

    router.put(
        '/update/:id',
        commonAuth,
        async (req, res) => {
            const result = await UserController.updateUser(req);
            res.status(result.status).send(result);
        }
    );

    router.delete(
        '/delete/:id',
        adminAuth,
        commonAuth,
        async (req, res) => {
            const result =await UserController.deleteUser(req);
            res.status(result.status).send(result);
        }
    );

module.exports = router;
