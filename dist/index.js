import { serve } from '@hono/node-server';
import axios from 'axios';
import dotenv from 'dotenv';
import { Hono } from 'hono';
dotenv.config();
const app = new Hono();
app.get('/getAccessToken', async (c) => {
    const appId = c.req.query('appId');
    const secret = process.env.APP_SECRET;
    console.log(`Received request for appId: ${appId}`);
    console.log(`Using secret: ${secret ? '[REDACTED]' : 'undefined'}`);
    const url = `https://api.weixin.qq.com/cgi-bin/stable_token?grant_type=client_credential&appid=${appId}&secret=${secret}`;
    const response = await axios.get(url);
    return c.json(response.data);
});
serve({
    fetch: app.fetch,
    port: 3000
}, (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
});
