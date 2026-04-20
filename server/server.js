import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

await connectDB()

// Routes
app.get('/',(req,res)=>{
    res.send('API is working')
})

// Admin Login Route
app.use('/api/admin',adminRouter)

app.use('/api/blog', blogRouter)
const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
    console.log(`server running on ${PORT}`)
})

export default app;

