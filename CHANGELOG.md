# Change Logs

## v2.1.9

 - fix bug: characters missing from split fonts ( `xfl` ).
   - glyph dedup was shared by all subsets, so `.notdef` was dropped from every subset but the first; the first real glyph then became glyph 0 and that character could not be shown. dedup within each subset and always keep `.notdef`.
   - a glyph used by both a BMP code and a supplementary code ( e.g. U+2EA9 / U+248E9 ) lost the supplementary code when no other glyph in the subset was above U+FFFF, since opentype.js only writes cmap format 12 then. use the supplementary code as the glyph's `unicode` in this case.
 - fix bug: fonts that were processed successfully were not added to the passed list ( typo `fil` ).
 - no longer skip `NotoSerifCJKtc-Black` and `SoukouMincho`, which failed only because of the notdef bug above.


## v2.1.8

 - fix bug: optional peer dependencies ranges are too narrow, causing `ERESOLVE` when installed in a project with other versions of them ( e.g., `yargs` 17, `fs-extra` 11 ).
   - widen ranges: `fs-extra` >= 9.1.0, `ttf2woff` >= 2.0.2, `ttf2woff2` >= 7, `yargs` 16 or 17 ( 18 is ESM only ).
 - support `ttf2woff` 3.x ( returns Uint8Array instead of `{buffer}` ).


## v2.1.7

 - upgrade `ttf2woff2` ( 4.x -> 8.x ) to fix vulnerabilities in its `node-gyp` -> `tar` dependency chain.
   - `ttf2woff2` is now an ES module, loaded via `require(esm)`: `xfl` cli requires node >= 20.19 / 22.12.
 - move cli ( `xfl`, `xfl-meta` ) dependencies to optional `peerDependencies`, so they are no longer installed along with the browser library.
   - `@plotdb/colors`, `fs-extra`, `progress`, `ttf2woff`, `ttf2woff2`, `yargs`
   - cli checks them before running, and prints the command to install them ( or run via `npx -p` ) if missing.
 - move `@plotdb/guides` to `devDependencies`.


## v2.1.6

 - fix bug: unhandled rejection when font failed to load, due to uncaught `init` call in xlfont constructor.
 - fix bug: failed font is kept in `xfl.fonts` and thus resolved directly in later `load` call with the same path.


## v2.1.5

 - fix bug: getotf fails for xlfont without matching chars.
   - reject with exception with Error 1028 to notify api caller as a quick workaround.


## v2.1.4

 - add `cssName` for font name used in CSS, to prevent bad font name from causing program to crash
 - deduct extension by path also name
 - use `cssName` for className generation
 - use `opentype` for `otf` extension
 - add `track` api for managing fonts constructed outside of xlfont.


## v2.1.3

 - remove the 350ms delay at the end of `xfl.update`


## v2.1.2

 - fix bug: `_fetch` should resolve proxise function `proxy`, otherwise proxised caller will wait indefinitely


## v2.1.1

 - fix bug: `opentype.load` in  `getotf` should be proxisized, otherwise flood of requests will be made


## v2.1.0

 - fix bug: format of css generation in fetch is not correct
 - export xlfont class


## v2.0.2

 - fix bug: default value for input dir and `output` directory should be `font` and `output`.
 - remove `dist` folder since it's flatten in root dir


## v2.0.1

 - publish module with files under `dist` in root too.


## v2.0.0

 - remove deprecated `xfl.js` and `xfl.min.js`
 - further minimize generated js file with mangling and compression
 - update `main`, add `browser` field in `package.json`.
 - upgrade modules
 - patch test code to make it work with upgraded modules
 - fix bug: opentype-url doesn't work
 - use Object URL for worker loading so we don't have to specify its path by ourselves


## v1.1.1

 - correctly support web worker by accepting options for worker and dependency url


## v1.1.0

 - support merging font locally by opentype.js
 - support web worker ( TBD )
 - suppoty `style` and `weight` information
 - wait explicitly until fonts loaded according to document.fonts in `xfl.update`
 - accept `use-worker` as an option, but still dont enable it
 - normalize font name if it's derived from url
 - load xlfont with woff instead of ttf.
 - support `hasChar(c)`
 - support `getPath(opt)` as xlfont method, which check chars for availability before rendering.
 - let misschar also keep tracks of supported char (by setting it to false)


## v1.0.13

 - null check sub.font[0] before using it
 - support string param in `load` api
 - point entry point from `xfl.js` to `index.js`


## v1.0.12

 - add back proxise since we can't actually remove it for now


## v1.0.11

 - remove dependency to proxise by inlining `once` function
 - rename `xfl.js` while keeping `index.js`, which will be removed in future minor update
 - rename `xfont` to `xlfont` to reflect package name.


## v1.0.10

 - escape space in class name
 - quote name in font family name that didn't quote in the last version


## v1.0.9

 - escape space in font name
 - quote name and url in font family styles
 - call update for non-xl fonts
 - fix incorrectly assignment in xfl.update


## v1.0.8

 - fix bug: `-a` option doesn't work in `xfl-meta`


## v1.0.7

 - fix incorrect versioning issue


## v1.0.5 / v1.0.6

 - skip notdef by reference instead of by name. This fixed `Taipei Sans TC Beta` generation issue.


## v1.0.4

 - handle newlines in metadata


## v1.0.3

 - support subsetting only single font in xfl command
 - better formatting of xfl-meta output


## v1.0.2

 - add `xfl-meta` command
 - add missing dependency in `build.js`
 - update `package.json` for some dependencies that should be for production


## v1.0.1

 - remove npm-shrinkwrap.json


## v1.0.0

 - completely rewrite xfl.ls
 - support font merging based on opentype.js
 - non-xl-font aware
 - better support for concurrent fetching
 - support promise in all api
 - use SIL-Open Licensed fonts only for demonstration
 - remove fontmin / gulp-rename dependency
 - add `woff` format output
 - use `@plotdb/opentype.js` for bug fixing
