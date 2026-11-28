# highlightjs-roc &middot; [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/exercism/highlightjs-roc/blob/main/LICENSE) [![npm version](https://img.shields.io/npm/v/@exercism/highlightjs-roc.svg?style=flat)](https://www.npmjs.com/package/@exercism/highlightjs-roc)

This repository contains a highlightjs plugin for the [Roc language](https://www.roc-lang.org/).

It covers the current Roc syntax: `match`, `for`, `while`, `var` and `$` variables, `return`, `and`/`or`, `|x|` lambdas, `${}` interpolation (including nested strings), `\\` multiline strings, character literals, numbers and type modules.
It uses no regex lookbehind, so it works in every browser.

## Installation

To install the package, run:

```shell
npm install @exercism/highlightjs-roc
```

Then register it with highlight.js:

```js
import hljs from "highlight.js";
import setupRoc from "@exercism/highlightjs-roc";

hljs.registerLanguage("roc", setupRoc);
```

## Publish on NPM

To publish the package, run:

```shell
bun publish
```

## Local development

First, install the dependencies:

```shell
bun install
```

Then run:

```shell
bun dev
```

This will start a [Vite dev server](https://vite.dev/) that shows some highlighted Roc code.

## Tests

To run the tests, run:

```shell
bun test
```

Each `test/markup/*.txt` file is highlighted and compared with its `.expected` file.
Some of them are example solutions from the [Roc track](https://github.com/exercism/roc).
