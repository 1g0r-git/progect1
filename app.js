const TApi = require('node-telegram-bot-api')

const tok = '8082682875:AAHOx5GVjGYCXpyYfXwJdYp1i4u-sEhRtb4'

const bot = new TApi(tok, {polling: true})

bot.on('message', msg => {
    console.log(msg)
})
