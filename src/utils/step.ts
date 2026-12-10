import { test } from '@playwright/test';

/**
 * Method decorator: wraps the method in a `test.step`, so it appears by name
 * in the HTML report, the trace and UI mode.
 *
 * Usage:
 *   @step('Set username')
 *   async setUsername(username: string) { ... }
 */
export function step(description: string) {
    return function <This, Args extends unknown[], Return>(
        target: (this: This, ...args: Args) => Promise<Return>,
        _context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>
    ) {
        return function (this: This, ...args: Args): Promise<Return> {
            return test.step(description, () => target.apply(this, args));
        };
    };
}
