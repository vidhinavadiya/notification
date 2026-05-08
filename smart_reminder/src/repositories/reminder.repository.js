const { Reminder } = require("../database/models");

class ReminderRepository {
    //create
    static async createReminder(data) {
        return await Reminder.create(data);
    }
    //get all 
    static async getAllRemindersByUser(userId) {
        return await Reminder.findAll({
            where: { userId }
        });
    }
    //get by id
    static async getReminderById(id) {
        return await Reminder.findByPk(id);
    }
    //update reminder
    static async updateReminder(id, data) {
        await Reminder.update(data, {
            where: { id }
        });
        return this.getReminderById(id);
    }
    //delete reminder
    static async deleteReminder(id) {
        return await Reminder.destroy({
            where: { id }
        });
    }
}

module.exports = ReminderRepository;