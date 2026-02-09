import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from '@routes/task.routes.js';
import authRoutes from '@routes/auth.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/tasks', taskRoutes);
app.use('/auth', authRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running http://localhost:${PORT}`);
});