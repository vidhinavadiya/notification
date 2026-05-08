// const sendNotification = async (user, reminder) => {
//   console.log("Sending Notification...");
//   console.log(`User: ${user.email}`);
//   console.log(`Title: ${reminder.title}`);
//   console.log(`Message: ${reminder.description}`);
// };

// module.exports = { sendNotification };


const admin = require("../database/config/firebase-key.json");

const sendNotification = async (user, reminder) => {
  try {
    if (!user.deviceToken) {
      console.log("No device token found");
      return;
    }

    const message = {
      token: user.deviceToken,
      notification: {
        title: reminder.title,
        body: reminder.description || "Reminder alert"
      },
      data: {
        reminderId: reminder.id.toString()
      }
    };

    await admin.messaging().send(message);

    console.log("Push notification sent successfully");

  } catch (error) {
    console.error("Firebase Error:", error.message);
  }
};

module.exports = { sendNotification };