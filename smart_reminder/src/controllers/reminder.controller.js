const { successResponse, serverError } = require("../helpers/response");
const ReminderService = require("../services/reminder.service");

class ReminderController {
    //create
    static async createReminder(req) {
        try {
            const result = await ReminderService.createReminder(req.body, req.user);
            return successResponse ({
                success: true,
                message: 'reminder created',
                data: result
            })
        } catch (error) {
            console.error(error);
            return serverError ({
                success: false,
                error: error.message
            });
        }
    }
    //get all reminder
    static async getUserReminders(req) {
        try {
            const reminders = await ReminderService.getAllReminders(req.user.id);
            return successResponse ({
                success: true,
                data: reminders
            });
        } catch (error) {
            console.error(error);
            return serverError ({
                success: false,
                error: error.message
            });
        }
    }
    //get by id 
    static async getReminderById(req) {
        try {
            const { id } = req.params;
            const reminder = await ReminderService.getReminderById(id);
            return successResponse ({
                success: true,
                data: reminder
            });
        } catch (error) {
            console.error(error);
            return serverError ({
                success: false,
                error: error.message
            });
        }
    }
    //update reminder
    static async updateReminder(req) {
        try {
            const { id } = req.params;
            const updateReminder = await ReminderService.updateReminder(
                id,
                req.body,
                req.user
            );
            return successResponse ({
                success: true,
                message: 'reminder updated',
                data: updateReminder
            });
        } catch (error) {
            console.error(error);
            return serverError ({
                success: false,
                error: error.message
            });
        }
    }
    //delete reminder
    static async deleteReminder(req) {
        try {
            const { id } = req.params;
            await ReminderService.deleteReminder(id);
            return successResponse({
                success: true,
                message: 'reminder deleted'
            });
        } catch (error) {
            console.error(error);
            return serverError({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = ReminderController;