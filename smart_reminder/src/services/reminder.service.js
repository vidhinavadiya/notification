const moment = require("moment-timezone");
const ReminderRepository = require("../repositories/reminder.repository");

class ReminderService {
    //create
    static async createReminder(data, user) {
        const { title, description, reminderTime } = data;
        const userTimezone = user.timezone;
        //convert to UTC
        const utcTime = moment.tz(reminderTime, userTimezone).utc().format();
        return await ReminderRepository.createReminder({
            userId: user.id,
            title,
            description,
            reminderTime: utcTime,
            timezone: userTimezone
        });
    }
    //all reminder
    static async getAllReminders(userId) {
        return await ReminderRepository.getAllRemindersByUser(userId);
    }
    //get by id
    static async getReminderById(id) {
        const reminder = await ReminderRepository.getReminderById(id);
        if (!reminder) {
            throw new Error("reminder not found");
        }
        return { reminder };
    }
    //update reminder
    static async updateReminder(id, data, user) {
        if (data.reminderTime) {
            const utcTime = moment
                .tz(data.reminderTime, user.timezone)
                .utc()
                .format();
            data.reminderTime = utcTime;
        }
        return await ReminderRepository.updateReminder(id, data);
    }
    //delete reminder
    static async deleteReminder(id) {
        return await ReminderRepository.deleteReminder(id);
    }
}

module.exports = ReminderService;