import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PRIVATE_AUTH_PASSWORD: { static: true },
	PRIVATE_S3_KEY_ID: { static: true },
	PRIVATE_S3_SECRET_KEY: { static: true },
	PRIVATE_S3_URL_EXPIRE_TIME: { static: true },
	PRIVATE_S3_ENDPOINT: { static: true },
	PRIVATE_S3_REGION: { static: true },
	PRIVATE_S3_BUCKET: { static: true },
	PRIVATE_S3_PREFIX: { static: true },
	TURSO_DATABASE_AUTH_TOKEN: { static: true },
	TURSO_DATABASE_URL: { static: true }
});
