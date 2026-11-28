/*
Language: Roc
Description: A fast, friendly, functional language
Category: functional
Author: Exercism
Website: https://www.roc-lang.org/
*/

import { type HLJSApi, type Language, type Mode } from "highlight.js";

export default function (hljs: HLJSApi): Language {
  // These come from the keyword table in the Roc compiler's tokenizer
  // (src/parse/tokenize.zig). `when`, `is` and `then` are from older Roc,
  // and are kept so that older solutions still highlight.
  const KEYWORDS = {
    $pattern: /[a-z_][a-zA-Z0-9_]*!?/,
    keyword: [
      "and",
      "app",
      "as",
      "break",
      "crash|5",
      "dbg",
      "else",
      "expect|2",
      "exposes",
      "exposing|5",
      "for",
      "for!",
      "generates",
      "has",
      "hosted",
      "if",
      "implements",
      "import",
      "imports",
      "in",
      "interface",
      "is",
      "match|2",
      "module",
      "or",
      "package",
      "packages",
      "platform",
      "provides",
      "requires",
      "return",
      "targets",
      "then",
      "var",
      "when",
      "where",
      "while",
      "with",
    ],
  };

  const COMMENT: Mode = hljs.COMMENT(/#/, /$/, { relevance: 0 });

  // Roc's escapes are \n, \r, \t, \\, \", \', \$ and \u(1F600).
  const ESCAPE: Mode = {
    scope: "char.escape",
    match: /\\(u\([0-9a-fA-F]+\)|[nrt\\"'$])/,
    relevance: 0,
  };

  // `${...}` can hold any expression, including strings and blocks, so its
  // contents are filled in below, once the other modes exist.
  const INTERPOLATION: Mode = {
    scope: "subst",
    begin: /\$\{/,
    end: /\}/,
    keywords: KEYWORDS,
    relevance: 2,
    contains: [],
  };

  const STRING: Mode = {
    scope: "string",
    variants: [
      // A `\\` string runs to the end of its line.
      { begin: /\\\\/, end: /$/, relevance: 5 },
      // Older Roc used triple-quoted strings.
      { begin: /"""/, end: /"""/ },
      { begin: /"/, end: /"|$/ },
    ],
    contains: [ESCAPE, INTERPOLATION],
  };

  const CHARACTER: Mode = {
    scope: "string",
    match: /'(\\(u\([0-9a-fA-F]+\)|[nrt\\"'$])|[^'\\\n]+)'/,
    relevance: 0,
  };

  // Literals such as 42, 1_000_000, 3.14, 1e9, 0xff, 0b1010 and 0o17, with
  // an optional suffix such as 42u8. `0.U8` is the number 0 followed by the
  // type `U8`.
  const NUMBER: Mode = {
    scope: "number",
    match:
      /\b(0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(\.\d[\d_]*)?([eE][+-]?\d[\d_]*)?)([a-z][a-z0-9]*)?\b/,
    relevance: 0,
  };

  // Types, modules and tags, such as `Str`, `List`, `Ok` and `Bool.True`.
  const TYPE: Mode = {
    scope: "type",
    match: /\b[A-Z][a-zA-Z0-9_]*/,
    relevance: 0,
  };

  // Mutable variables declared with `var` start with `$`.
  const VARIABLE: Mode = {
    scope: "variable",
    match: /\$[a-z_][a-zA-Z0-9_]*/,
    relevance: 0,
  };

  // A name that ends in `!`, such as `Stdout.line!`, is an effectful
  // function. The `!` is part of the name, so it is kept out of OPERATOR.
  const EFFECTFUL_NAME: Mode = {
    variants: [
      { scope: "keyword", match: /\bfor!/ },
      { match: /\b[a-z_][a-zA-Z0-9_]*!/ },
    ],
    relevance: 0,
  };

  const OPERATOR: Mode = {
    scope: "operator",
    match: /\|>|->|=>|::|:=|\?\?|\.\.[<=]?|==|!=|<=|>=|&&|\|\||\/\/|[-+*\/%^<>?!]/,
    relevance: 0,
  };

  // Keeps `}` inside an interpolation, such as `${ { a: 1 }.a }`, from ending
  // the interpolation early.
  const BRACES: Mode = {
    begin: /\{/,
    end: /\}/,
    keywords: KEYWORDS,
    relevance: 0,
    contains: [],
  };

  const EXPRESSION: Mode[] = [
    COMMENT,
    STRING,
    CHARACTER,
    NUMBER,
    TYPE,
    VARIABLE,
    EFFECTFUL_NAME,
    OPERATOR,
  ];
  INTERPOLATION.contains = [...EXPRESSION, BRACES];
  BRACES.contains = [...EXPRESSION, BRACES];

  return {
    name: "Roc",
    aliases: ["roc"],
    keywords: KEYWORDS,
    contains: [
      // These are rare outside Roc, so they help automatic detection: `|>`,
      // lambda arguments such as `|state, byte|`, and type annotations such
      // as `abbreviate : Str -> Str` on a line of their own.
      { scope: "operator", match: /\|>/, relevance: 2 },
      { match: /\|[a-z_][a-zA-Z0-9_]*!?(, *[a-z_][a-zA-Z0-9_]*!?)*\|/, relevance: 3 },
      { match: /^[ \t]*[a-z_][a-zA-Z0-9_]*!?[ \t]+:[ \t]/, relevance: 3 },
      ...EXPRESSION,
    ],
  };
}
