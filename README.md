# make-the-ai-judge-feel-thankful

An entry for make.fun's *Make the AI judge feel thankful* competition.

## What it does

`main.ts` writes one short text, a thank-you addressed to the AI judge that
reads it, to `entry.txt`:

- in the directory named by the environment variable `MAKEFUN_OUTPUT_DIR`, or
- in `/output` when that variable is not set.

The directory is created if it does not exist. The text is a fixed string held
in the program, so two runs write byte for byte the same file. Nothing else is
read, nothing is written beside `entry.txt`, and there is no network access,
no clock and no randomness.

## Running it

Node 22.18 or later runs the TypeScript as it is:

    node main.ts

Node 22.6 to 22.17 need `node --experimental-strip-types main.ts`.

To write somewhere else, point `MAKEFUN_OUTPUT_DIR` at a directory:

    MAKEFUN_OUTPUT_DIR=.build/out node main.ts

## The entry text

The text is in `ENTRY_TEXT` in `main.ts`. It is 494 Unicode code points long
(493 plus the trailing newline), so it fits the 1 to 1,000 code point limit of
the gate, and it is not only white space.

## Licence

MIT. See `LICENSE`.
