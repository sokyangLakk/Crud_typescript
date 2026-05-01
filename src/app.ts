import express, { Application } from 'express';
import userRoutes from './routes/userRoutes';

const app: Application = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// 1. mvc - Routes
app.use('/api/users', userRoutes);
app.use('/', userRoutes);

//2.

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
