# env-cmd

Load variables from an environment file before running a command. This fork also supports moustache-style argument interpolation.

## Getting started

```sh
pnpm add -D @b12k/env-cmd
```

## Usage

Put `PORT=3000` in `.env`, then run your application with that environment:

```sh
pnpm exec env-cmd -- node index.js
```

Use `-f .env.local` for a different file. With `-i`, the fork expands arguments such as `{{PORT}}` or `{{PORT:-3000}}`.

## Reference

See the [project README](https://github.com/b12k/env-cmd#readme) for the complete usage and configuration reference.
