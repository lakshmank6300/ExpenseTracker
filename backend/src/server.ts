import express from "express";
import { ENV } from "./config/env";
import { connectDB } from "./config/db";
import authRoutes from './routes/auth.routes'
import expenseRoutes from './routes/expense.routes'
import cors from "cors";
connectDB();

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use('/api/auth/',authRoutes);
app.use('/api/expenses',expenseRoutes);

app.listen(ENV.PORT , ()=>{
    console.log(`Server is running in ${ENV.PORT}`);
})