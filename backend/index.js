import 'dotenv/config'; // ← sab se pehle
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dns from 'dns';
import postRouter from './Apis/bookApis.js';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // fallback

app.use((req, res, next) => {
    console.log('→', req.method, req.originalUrl);
    console.log('   content-type:', req.headers['content-type']);
    console.log('   body:', req.body);
    next();
});

app.use('/api', postRouter);

console.log('MONGO_URI:', process.env.DATABASE_URL ? '✅ set' : '❌ missing');

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        await mongoose.connect(process.env.DATABASE_URL, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log('✅ MongoDB connected');
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    }
}
start();