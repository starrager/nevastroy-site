import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app=express();
const PORT=process.env.PORT||5178;
const chatLimiter=rateLimit({
    windowMs:60*1000,
    max:10,
    message:{error:'Слишком много запросов. Подождите минуту.'}
})
process.env.NODE_TLS_REJECT_UNAUTHORIZED='0'

app.use(cors());
app.use(express.json());

import requestRoutes from './routes/database.routes'
import requestLogin from './routes/login.routes'
import {logger} from './utils/logger'

app.use('/api',requestRoutes)
app.use('/login',requestLogin)
app.use('/chat',chatLimiter)

app.listen(PORT,()=>{
    logger.info(`Server running on http://localhost:${PORT}`);
});