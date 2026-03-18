import type { Env } from '../types/env';

export const getDatabase = (env: Env) => env.DB;
