import en from "../locales/en.json";

type Tree = { [segment: string]: string | Tree };

export function t(key: string): string {
  let node: string | Tree = en as Tree;
  for (const segment of key.split(".")) {
    if (typeof node === "string") return key;
    node = node[segment];
    if (node === undefined) return key;
  }
  if (typeof node === "string") return node;
  return key;
}
