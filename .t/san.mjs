import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeExternalLinks from "rehype-external-links";
import { readFileSync } from "node:fs";

const md = readFileSync("/tmp/pr.md", "utf8");
const schema = {
  ...defaultSchema,
  tagNames: [
    ...(defaultSchema.tagNames || []),
    "details",
    "summary",
    "picture",
    "source",
    "video",
    "hr"
  ],
  attributes: {
    ...defaultSchema.attributes,
    "*": [
      ...(defaultSchema.attributes?.["*"] || []),
      "align",
      "width",
      "height",
      "loading",
      "decoding",
      "style"
    ],
    img: [
      ...(defaultSchema.attributes?.img || []),
      "width",
      "height",
      "loading",
      "decoding",
      "align"
    ]
  }
};
const render = (plugins) =>
  renderToStaticMarkup(
    React.createElement(
      Markdown,
      { remarkPlugins: [remarkGfm], rehypePlugins: plugins },
      md
    )
  );
const out = render([
  rehypeRaw,
  [rehypeSanitize, schema],
  [rehypeExternalLinks, { target: "_blank", rel: "noopener noreferrer" }]
]);
const plain = render([rehypeRaw]);
const count = (h, re) => (h.match(re) || []).length;
console.log("len raw", plain.length, "len san", out.length);
for (const sel of [
  /<img/g,
  /<details/g,
  /<summary/g,
  /<table/g,
  /<td/g,
  / style="/g,
  /align="center"/g,
  /loading="lazy"/g
]) {
  console.log(String(sel), "raw:", count(plain, sel), "san:", count(out, sel));
}
console.log(
  "danger left:",
  [
    "<script",
    "onerror",
    "onclick",
    "javascript:",
    "<iframe",
    "srcdoc",
    "<form",
    "<meta",
    "<object"
  ]
    .map((d) => d + "=" + out.includes(d))
    .join(" ")
);
console.log("sample img:", (out.match(/<img[^>]{0,200}/) || [""])[0].slice(0, 220));
console.log(
  "sample details:",
  (out.match(/<details>[\s\S]{0,120}/) || [""])[0].slice(0, 160)
);
