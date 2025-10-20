import app from './app';
import {envConfig} from './config/env';
import {connectToDatabase} from '@/config/database';
import 'module-alias/register';

const bootstrap = async () => {
  await connectToDatabase();

  app.listen(envConfig.port, () => {
    console.log(`Server is running on port ${envConfig.port}`);
  });
};

bootstrap();
