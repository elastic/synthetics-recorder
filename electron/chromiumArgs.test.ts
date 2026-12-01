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

import { CHROMIUM_ARGS_ENV, getExtraChromiumArgs } from './chromiumArgs';

describe('getExtraChromiumArgs', () => {
  it('returns an empty array when the variable is not set', () => {
    expect(getExtraChromiumArgs({})).toEqual([]);
  });

  it('returns an empty array when the variable is empty or blank', () => {
    expect(getExtraChromiumArgs({ [CHROMIUM_ARGS_ENV]: '' })).toEqual([]);
    expect(getExtraChromiumArgs({ [CHROMIUM_ARGS_ENV]: '   ' })).toEqual([]);
  });

  it('returns a single argument', () => {
    expect(getExtraChromiumArgs({ [CHROMIUM_ARGS_ENV]: '--auth-server-allowlist=none' })).toEqual([
      '--auth-server-allowlist=none',
    ]);
  });

  it('splits multiple arguments and ignores extra whitespace', () => {
    expect(
      getExtraChromiumArgs({
        [CHROMIUM_ARGS_ENV]: '  --auth-server-allowlist=none \t --lang=fr  ',
      })
    ).toEqual(['--auth-server-allowlist=none', '--lang=fr']);
  });

  it('reads process.env by default', () => {
    const previous = process.env[CHROMIUM_ARGS_ENV];
    process.env[CHROMIUM_ARGS_ENV] = '--lang=fr';
    try {
      expect(getExtraChromiumArgs()).toEqual(['--lang=fr']);
    } finally {
      if (previous === undefined) {
        delete process.env[CHROMIUM_ARGS_ENV];
      } else {
        process.env[CHROMIUM_ARGS_ENV] = previous;
      }
    }
  });
});
