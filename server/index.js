import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import infoRouter from './routes/info.routes.js';
import ConnectDB from './utils/db.connection.js';
import teamMemberRouter from './routes/teamMember.route.js';
import newsRouter from './routes/news.route.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';


dotenv.config();


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.FRONTEND_URL,   // Allow only your frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
app.use(bodyParser.json());

// Routes
console.log("Mounting infoRouter");
app.use("/api/v0", infoRouter);
console.log("Mounting teamMemberRouter");
app.use("/api/v0", teamMemberRouter);
console.log("Mounting newsRouter");
app.use("/api/v0", newsRouter);


// app.use(express.static(path.join(__dirname, '../pulok/dist')));

// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, '../pulok/dist/index.html'));
// });


app.listen(PORT, () => {   
    ConnectDB();
    console.log(`Server is running on port ${PORT}`);
});
