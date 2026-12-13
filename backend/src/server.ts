import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import fs from 'fs'
import path from 'path'
import swaggerUi from 'swagger-ui-express'
import {swaggerSpec} from './swagger'

dotenv.config();

const app=express();
const PORT=process.env.PORT||5178;
const chatLimiter=rateLimit({
    windowMs:60*60*1000,
    max:100,
    message:{error:'Слишком много запросов. Подождите минуту.'},
    // keyGenerator:(req)=>req.ip||'127.0.0.1',
    // skip:()=>false
})
process.env.NODE_TLS_REJECT_UNAUTHORIZED='0'

const logsDir=path.join(process.cwd(),'logs')
if(fs.existsSync(logsDir)){
    fs.readdirSync(logsDir).forEach((file)=>{
        fs.unlinkSync(path.join(logsDir,file))
    })
}

app.use(cors());
app.use(express.json());
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec))
import requestRoutes from './routes/database.routes'
import requestLogin from './routes/login.routes'
import {logger} from './utils/logger'

app.use('/api',requestRoutes)
app.use('/login',requestLogin)
app.use('/chat',chatLimiter)

app.listen(PORT,()=>{
    logger.info(`Server running on http://localhost:${PORT}`);
});

export default app