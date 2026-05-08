const express = require('express');
const router = express.Router();
const ReminderController = require("../controllers/reminder.controller");
const { adminAuth, commonAuth } = require('../middlewares/role.middleware');


router.post(
    '/create',
    adminAuth,
    async (req, res) => {
        const result = await ReminderController.createReminder(req);
        res.status(result.status).send(result);
    }
);

router.get(
    '/all',
    commonAuth,
    async (req, res) => {
        const result = await ReminderController.getUserReminders(req);
        res.status(result.status).send(result);
    }
);

router.get(
    '/all/:id',
    commonAuth,
    async (req, res) => {
        const result = await ReminderController.getReminderById(req);
        res.status(result.status).send(result);
    }
);

router.put(
    '/update/:id',
    adminAuth,
    async (req, res) => {
        const result = await ReminderController.updateReminder(req);
        res.status(result.status).send(result);
    }
);

router.delete(
    '/delete/:id',
    adminAuth,
    async (req, res) => {
        const result = await ReminderController.deleteReminder(req);
        res.status(result.status).send(result);
    }
);

module.exports = router;