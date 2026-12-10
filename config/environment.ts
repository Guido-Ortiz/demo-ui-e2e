import dotenv from 'dotenv';
import path from 'path';

// Load .env here so TEST_ENV is available wherever this module is imported.
// Variables already set in the shell take precedence over .env.
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const environments = {
    qa: { baseUrl: 'https://www.saucedemo.com/' },
    staging: { baseUrl: 'https://www.saucedemo.com/' }
} as const;

export type EnvName = keyof typeof environments;

const envName = process.env.TEST_ENV ?? 'qa';

if (!(envName in environments)) {
    throw new Error(
        `Unknown TEST_ENV "${envName}". Valid values: ${Object.keys(environments).join(', ')}`
    );
}

export const env = environments[envName as EnvName];

function required(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable ${name}. Set it in .env`);
    }
    return value;
}

// Read lazily so tests that don't log in don't need the credentials.
export const credentials = {
    get username() { return required('USER_NAME'); },
    get password() { return required('USER_PASSWORD'); },
};
