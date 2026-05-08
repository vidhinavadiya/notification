const cron = require('node-cron');
const moment = require('moment');
const { Reminder, User} = require('../database/models');
const { sendNotification } = require('../utils/notification');

const startReminderJob = () => {
    //every minute
    cron.schedule('* * * * *', async() => {
        console.log("checking reminders....");

        try {
            const now = moment.utc();

            //1 minute window check 
            const start = now.clone().subtract(1, 'minute').toDate();
            const end = now.toDate();

            const reminders = await Reminder.findAll({
                where: {
                    reminderTime: {
                        [require('sequelize').Op.between]: [start, end]
                    },
                    isSent: false
                }
            });

            for (let reminder of reminders) {
                //user fetch
                const user = await User.findByPk(reminder.userId);
                console.log(`reminder triggered: ${reminder.title}`);

                //notification call
                await sendNotification(user, reminder);
                //mark as sent
                reminder.isSent = true;
                await reminder.save();
            }
        } catch (error) {
            console.error("cron error:", error.message);
        }
    });
};

module.exports = startReminderJob;