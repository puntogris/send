import { drizzle } from 'drizzle-orm/libsql';
import { TURSO_DATABASE_AUTH_TOKEN, TURSO_DATABASE_URL } from '$app/env/private';
import { createClient } from '@libsql/client';

const client = createClient({
	url: TURSO_DATABASE_URL,
	authToken: TURSO_DATABASE_AUTH_TOKEN
});

export const db = drizzle(client);
