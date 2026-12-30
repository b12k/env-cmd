# Changelog

## [11.1.2](https://github.com/b12k/env-cmd/compare/11.1.1...11.1.2) (2026-12-30)

### Bug Fixes

* **deps:** update dependencies ([5f31d66](https://github.com/b12k/env-cmd/commit/5f31d6624d48447875ae95c836cbc35a69bb5728))

## [11.1.1](https://github.com/b12k/env-cmd/compare/11.1.0...11.1.1) (2026-12-26)

### Bug Fixes

* **deps:** update dependencies ([4c1b256](https://github.com/b12k/env-cmd/commit/4c1b25600d08fabd3040482ea04f14d24c40ad3d))

## [11.1.0](https://github.com/b12k/env-cmd/compare/10.1.0...11.1.0) (2026-12-25)

### Features

* adds moustage interpolation ([6819370](https://github.com/b12k/env-cmd/commit/68193709aa9bf4a01bc152765176781cbeefc303))
* **ci:** add commitlint and husky ([e054744](https://github.com/b12k/env-cmd/commit/e0547440934d22938ee95f82d781de085154e9da))
* **ci:** add windows support to github actions ([7375982](https://github.com/b12k/env-cmd/commit/737598269fd7b4159a65f51afb42be689050f227))
* **ci:** change to github actions for ci ([f8a3173](https://github.com/b12k/env-cmd/commit/f8a3173fda68bb728f105abe3d2ccba4f6d83d1d))

### Bug Fixes

* add  type module support ([8d94925](https://github.com/b12k/env-cmd/commit/8d94925a445506aef3bbc1fadbb984c7a98eba0c))
* **ci:** align GitHub Actions with mvm ([#4](https://github.com/b12k/env-cmd/issues/4)) ([28b8a85](https://github.com/b12k/env-cmd/commit/28b8a8568ab9119d17d51d75205b3638fb835718))
* **ci:** standardize checks, releases and docs [skip release] ([#5](https://github.com/b12k/env-cmd/issues/5)) ([3d97820](https://github.com/b12k/env-cmd/commit/3d978208ddf5abbcafbf3d2e74934c1f2c76938c))
* **deps:** update dependencies ([49887c2](https://github.com/b12k/env-cmd/commit/49887c2a041e3496c6793f6946c9b8d3692f99e6))
* typo update in test & ts lint update in ts ([9da35b5](https://github.com/b12k/env-cmd/commit/9da35b5277122449163e8a50025e398e71a9283f))
* version update ([72be538](https://github.com/b12k/env-cmd/commit/72be538fc1f997d8cdf5af88239eded7c7d7520f))

### Reverts

* version update ([7008403](https://github.com/b12k/env-cmd/commit/70084037f3f2b66a24ea1243501c3f6e482a031c))

## 11.0.0

- **BREAKING**: Drop support for nodejs `v8` to `v20.9`. The minimum supported nodejs version is now `v20.10`.
- **BREAKING**: Must use `--` to separate the `env-cmd` flags from the command to execute (`env-cmd -f .env -- node index.js`).
- **BREAKING**: Removed `-r` flag and use only `-f` flag.
- **BREAKING**: Support inline comments in `.env` files. A `#` character now signifies the start of an inline comment, unless the value is surrounded by quotation marks (`"`).
- **BREAKING**: Migrated the repository to ESM modules instead of CommonJS.
- **BREAKING**: Support variable expansion using curly-brace syntax (`${MY_VAR}`), when the `-x` option is enabled.
- **Feature**: Support loading env variables from `.cjs` and `.mjs` files.
- **Feature**: Support loading env variables from `.ts`, `.cts`, and `.mts` files.
- **Feature**: When loading an invalid JSON file, show the original parse error.
- **Feature**: Add a more helpful error message when trying to invoke env-cmd as a standalone command.
- **Feature**: Added support for nested env variables within env files with the `--recursive` flag
- **Docs**: clarify how variable expansion works.
- **Internal**: Replaced Travis CI with GitHub Actions, run unit tests on windows.
- **Internal**: Configure automatic releases to npm from GitHub Actions
- **Internal**: Refactor the loader logic, to make it easier to add other loaders.
- **Upgrade**: Update all dependencies.
- **Upgrade**: Upgraded all devDependencies

## 10.1.0

- **Feature**: Added support for expanding vars using the `-x` flag.
Note: only supports `$var` syntax
- **Feature**: Added support for `--silent` flag that ignores env-cmd errors and missing files and
only terminates on caught signals
- **Feature**: Added a new `--verbose` flag that prints additional debugging info to `console.info`
- **Upgrade**: Upgraded dependency `commander` to `4.x`
- **Upgrade**: Upgraded devDependencies `sinon`, `nyc`, and `ts-standard`
- **Fix**: Handle case where the termination signal is the termination code

## 10.0.1

- **Fix**: Fixed bug introduced by strict equal checking for `undefined` when the value was `null`. This
bug caused most executions of `env-cmd` to fail with an error, when in fact no error had occurred.

## 10.0.0

- **BREAKING**: Typescript now targets ES2017
- **Fix**: Default RC files will now properly be searched
- **Change**: Fixed some documentation issues
- **Change**: Use `ts-standard` instead of `eslint` for linting

## 9.0.3

- **Fix**: Use global flag on regex when parsing and preserving newline characters in env values (thanks to MaximTovstashev)

## 9.0.2

- **Fix**: CLI will now exit with non-zero error code when an error is encountered (thanks to blagh)

## 9.0.1

- **BREAKING**: Fixed major bug that required passing `--` in order to pass flags to the command.
Normally I release major breaking changes as major versions, but this was a bug and no documentation
anywhere states using `--` as intended or official behavior.
- **Change**: Fixed some documentation issues
- **Change**: `npm run lint` command now includes calling `tsc` to check for typescript errors

## 9.0.0

- ***BREAKING***: Converted project to Typescript
- ***BREAKING***: Changes to all option flags, see docs for new options
- ***BREAKING***: Dropping support for node v4 and v6
- **Change**: Updated all dependencies
- **Change**: Update package-lock.json file
- **Feature**: Added support for asynchronous .env and .rc files
- **Feature**: Added support for a programmatic API
- **Feature**: Added --use-shell option (thanks to nidkil)
- **Fix**: Keep newline (`\n`) characters intact when parsing env files
- **Change**: Added node v10 and v12 to build automation
- **Change**: Updated Readme file to reflect new options and CLI changes

## 8.0.2

- **Change**: Updated dependencies and packages.json to fix `npm audit` concerns.

## 8.0.1

- **Bug**: Properly propagate child process exit signals and codes to parent process

## 8.0.0

- ***BREAKING***: Stripe out spaces around the `key` and `value` in an env file. In order to include a beginning/ending space in an env var value, you need to surround the value in double or single quotes. `ENV = " Value"`
- **Bug**: Fixed some bugs around how the parent process and spawn processes are killed
- **Change**: Updated a number of core libraries: `cross-spawn`, `coveralls`, `istanbul -> nyc`, `mocha`, `proxyquire`, `sinon`, `standard`

## 7.0.0

- ***BREAKING***: The `.env` file path resolving has been changed to allow for absolute pathing, relative pathing, and `~` home directory pathing. Please
see Readme.md for more info about how the new pathing conventions work.

## 6.0.0

- ***BREAKING***: Fallback to default `.env` file behavior is no longer the default behavior. You must specify `--fallback` option for that behavior now.
- ***BREAKING***: A specific node version has been set in package.json. Current minimum version is `>=4.0.0`. *Note: the implied minimum version
before this release was always `4.0.0`, but now it is explicitly set and could produce warnings by npm if included in projects that utilizes a
node version that is less than `4.0.0`.*
- **Feature**: Added `--fallback` option to allow for falling back to the default `.env` file if the provided `.env` file is not found.
- **Feature**: Added ability to select multiple environments from the `.env-cmdrc` file. The environments override each other like this:
`development,production` where `production` vars override `development` vars if they share the same vars.
- **Bug**: `env-cmd` no longer crashes when it cannot find the provided `.env` file. Instead, it will execute as normal, but without included any custom env vars. *Note: it will still include system and shell vars.*

## 5.1.0

- **Feature**: Added new option `--no-override` that when passed will make it so that the env file
vars will not overwrite already defined env vars on `process.env` or in the shell
- **Updated Dev-Dependencies**: `standard >= 10.0.0`, `sinon >= 2.0.0`

## 5.0.0

- ***BREAKING***: Inline comments are no longer allowed in `.env` files (full line comments are still allowed)
- ***BREAKING***: `.env` file no longer supports the `env var` format (only `env=var` is allowed now)
- ***BREAKING***: Double Quotes are no longer needed when using special symbols (such as `#`) in the value portion of an env var
- **Feature**: if the given env file cannot be found, it will auto default to searching
the execution directory for a file called `.env` and use that as a fallback. See README for why this is
helpful. (special thanks to Alexander Praetorius)

## 4.0.0

- ***BREAKING***: In order to use double quotes as part of the env value, you must now surround those double quotes with an additional set of quotes: So `ENV1="value"` -> `ENV1=""value""` (this only applies to double quotes, single quotes continue to work as normal)
- **Bug**: Fixed bug in the comment stripper function that would remove env values that included a `#`. Now, in order to use a `#` in a env value, you have to surround that env value in double quotes: `ENV="Some#Value"`.
- **Bug**: Fixed a major bug with the `.env-cmdrc` file that would not add system env vars back in after reading the `.env-cmdrc` file. This meant that system vars like `PATH` would not exist when running the command.

## 3.0.0

- **Feature**: Added ability to use an `.env-cmdrc` file to hold multiple configs
- **Feature**: Added ability to pass in a regular `.js` file exporting an object for your env file (special thanks to Jon Scheiding!)
- **Change**: Updated core `cross-spawn` lib to 5.0.1

## 2.2.0

- **Feature**: Added support for .json env files (special thanks to Eric Lanehart!)

## 2.1.0

- **Feature**: Added support for `key value` mapping in env vars file
- **Feature**: Added support for inline comments `ENV=VALUE # inline comment`
- **Change**: Will now ignore invalid lines in env vars file instead of throwing an error
- **Change**: Migrated all the parsing over to regex since the file format is simple enough right
now to support that
- **Bug**: Removed old test cases for the `-e/--env` flags that were not needed anymore

## 2.0.0

- ***BREAKING***: Removed the `-e` and `--env` flags. Now it just expects the first arg to `env-cmd` to be the relative path to the env file: `env-cmd env_file command carg1 carg2`
- **Change:** `ParseEnvFile` is now more properly named `ParseEnvString`
- **Feature:** `ParseEnvString` will ignore comment lines (lines starting with `#`)
- **Feature:** `ParseEnvString` will ignore empty lines in env file
- **Bug:** `ParseEnvString` will extract the last line even if no newline (`\n`) exists on it

## 1.0.1

- Fixed badges
- Added .npmignore
- Added help text to be printed out on certain errors
- Handled uncaught errors nicely

## 1.0.0

- Initial release
