// code used by TypeORM migration commands and the seed script

import { config as loadDotenv } from 'dotenv';
import { join } from 'path';
import { DataSource } from 'typeorm';
import { baseDatabaseOptions } from '../config/database.config';
import { validateEnvironment } from '../config/env.validation';

loadDotenv();

export default new DataSource({
  ...baseDatabaseOptions(validateEnvironment(process.env)),
  entities: [join(__dirname, '..', 'models', '*.{ts,js}')],
  migrations: [join(__dirname, 'migrations', '*.{ts,js}')],
});
