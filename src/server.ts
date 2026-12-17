import express from 'express';
import 'dotenv/config'
import cors from 'cors'
import router from './router.ts';
import { connectDB } from './config/db.ts';
import { corsConfig } from './config/cors.ts';

connectDB();
const app = express();
app.use(cors(corsConfig))
// Leer datos de formularios
app.use(express.json());

app.use('/', router);

export default app