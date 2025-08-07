const fs = require('fs')
const https = require('https')
const ax = require('axios')

const hAgent = new https.Agent({
  cert : fs.readFileSync('/etc/ssl/certs/3x-ui.pem'), // public
  key : fs.readFileSync('/etc/ssl/certs/3x-ui.key'), // privat
  rejectUnauthorized : true
})

async function main() {
  try{
    const baselURL = 'https://185.121.13.36:19078/Xhk-7B_S0R'
    
    const login = {
    username : '1g0r', 
    password : 'I4PIVn-V_d'
  }
    const client = ax.create({
    baselURL,
    hAgent,
   withCredentials : true
  })
    const loginStat = await client.post('/login', login)
    console.log('Status', loginStat.status)

  } catch(err){
    console.error('Error:', err.message)
  }
}
main()