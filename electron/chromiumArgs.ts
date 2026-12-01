/*
MIT License

Copyright (c) 2021-present, Elastic NV

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

/**
 * Name of the environment variable holding extra Chromium launch arguments.
 */
export const CHROMIUM_ARGS_ENV = 'RECORDER_CHROMIUM_ARGS';

/**
 * Reads extra Chromium launch arguments from the whitespace-separated
 * `RECORDER_CHROMIUM_ARGS` environment variable
 * (e.g. `--auth-server-allowlist=none`).
 *
 * The arguments are applied to both the recording browser and the browser
 * used by the `Test` button. When the variable is unset or empty, an empty
 * array is returned and the default behavior is unchanged.
 *
 * Values containing spaces are not supported.
 */
export function getExtraChromiumArgs(
  env: Record<string, string | undefined> = process.env
): string[] {
  return (env[CHROMIUM_ARGS_ENV] ?? '').split(/\s+/).filter(Boolean);
}
