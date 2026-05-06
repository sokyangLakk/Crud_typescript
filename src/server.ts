import express, { Application } from 'express';
import userRoutes from './routes/userRoutes';

const app: Application = express();
const port = process.env.PORT || 3000;


app.use(express.json());


app.use('/api/users', userRoutes);
app.use('/', userRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
