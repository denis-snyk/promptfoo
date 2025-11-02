# repeat-pass-rate

You can run this example with:

```bash
npx promptfoo@latest init --example repeat-pass-rate
```

This example demonstrates how to use the `PROMPTFOO_TEST_REPEAT_PASS_RATE_THRESHOLD` environment variable to ensure that individual tests pass a minimum percentage of times when repeated.

## Overview

When testing non-deterministic AI systems (like agents or LLMs with high temperature), you may want to:

- Run each test multiple times using `--repeat N`
- Ensure **EVERY individual test** passes at least X% of those repeats
- Get a non-zero exit code if ANY test fails to meet the threshold

This is different from `PROMPTFOO_PASS_RATE_THRESHOLD`, which checks the overall pass rate across ALL tests.

## Environment Variables

This example uses:

- `PROMPTFOO_TEST_REPEAT_PASS_RATE_THRESHOLD` - Minimum pass rate (0-100) that each individual test must achieve across its repeats

## How It Works

The `unreliableProvider.mjs` simulates an unreliable system that:

- Passes the first N times it's called (based on the input value)
- Fails all subsequent calls

In this example:

- **Test 1**: Set to pass 7 times, then fail (70% pass rate with 10 repeats)
- **Test 2**: Set to pass 9 times, then fail (90% pass rate with 10 repeats)

With `PROMPTFOO_TEST_REPEAT_PASS_RATE_THRESHOLD: 90`:

- Test 1 will **FAIL** the threshold check (only 70% pass rate)
- Test 2 will **PASS** the threshold check (90% pass rate)
- The CLI will exit with a non-zero exit code

## Running the Example

1. Run with 10 repeats:

   ```bash
   promptfoo eval --repeat 10
   ```

2. Observe the output showing which tests failed to meet the threshold

3. Try changing the threshold to 70 to see all tests pass:

   ```yaml
   env:
     PROMPTFOO_TEST_REPEAT_PASS_RATE_THRESHOLD: 70
   ```
