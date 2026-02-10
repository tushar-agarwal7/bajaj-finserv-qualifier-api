import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import bfhlRoutes from './routes/bfhlRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(helmet());
app.use(cors());

app.use(express.json());


app.use('/', bfhlRoutes);

app.use(errorHandler);

export default app;
