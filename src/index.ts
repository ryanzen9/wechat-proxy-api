import { serve } from '@hono/node-server'
import axios from 'axios'
import dotenv from 'dotenv'
import { Hono } from 'hono'

dotenv.config()

const app = new Hono()

app.post('/getAccessToken', async (c) => {
    const body = await c.req.json()
    const appid = body.appid
    const secret = process.env.APP_SECRET
    const grant_type = 'client_credential'
    console.log(`Received request for appId: ${appid}`)
    console.log(`Using secret: ${secret ? '[REDACTED]' : 'undefined'}`)
    const url = `https://api.weixin.qq.com/cgi-bin/stable_token?grant_type=client_credential`;

    const response = await axios.post(url, {
        appid,
        secret,
        grant_type
    });

    return c.json(response.data)
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
