import express from 'express';
import cors from 'cors';
import {corsOptions} from '@/middleware/cors';
import {errorHandler} from '@/middleware/errorHandler';

const app = express()


app.use(
  cors(corsOptions)
);

// Routes


app.use(errorHandler);
export default app;