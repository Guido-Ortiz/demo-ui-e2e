import { mergeTests } from '@playwright/test';
import { test as pagesTest } from './pages.fixture';
// import { test as usersTest } from './users.fixture';

export const test = mergeTests(pagesTest);
export { expect } from '@playwright/test';