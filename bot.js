require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");

const TOKEN = process.env.TELEGRAM_TOKEN;

if (!TOKEN) {
    console.error("❌ خطأ: لم يتم تعيين TELEGRAM_TOKEN في ملف .env");
    process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

// القائمة الرئيسية
function menu(chatId) {
    bot.sendMessage(chatId, `
🤖 لوحة التحكم

اختر ما تريد:
`, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [
                [{ text: "📸 الصور", callback_data: "photos" }],
                [{ text: "🎥 الفيديو", callback_data: "videos" }],
                [{ text: "📍 المواقع", callback_data: "locations" }]
            ]
        }
    });
}

// أمر البدء
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    console.log(`👤 مستخدم جديد: ${msg.from.first_name} (${chatId})`);
    menu(chatId);
});

// معالج الأزرار
bot.on("callback_query", (q) => {
    const chatId = q.message.chat.id;

    if (q.data === "photos") {
        bot.sendMessage(chatId, "📸 سيتم عرض الصور هنا");
        bot.answerCallbackQuery(q.id);
    }

    if (q.data === "videos") {
        bot.sendMessage(chatId, "🎥 سيتم عرض الفيديو");
        bot.answerCallbackQuery(q.id);
    }

    if (q.data === "locations") {
        bot.sendMessage(chatId, "📍 سيتم عرض المواقع");
        bot.answerCallbackQuery(q.id);
    }
});

// معالج الأخطاء
bot.on("polling_error", (error) => {
    console.error("❌ خطأ في البوت:", error.message);
});

console.log("🤖 البوت يعمل الآن...");

module.exports = bot;
