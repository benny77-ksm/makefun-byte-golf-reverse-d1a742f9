import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
let answer = text
  .split("\n")
  .map((line) => [...line].reverse().join(""))
  .join("\n");
if (text && !text.endsWith("\n")) {
  answer += "\n";
}
writeFileSync("/output/" + name.replace(".in", ".out"), answer);
