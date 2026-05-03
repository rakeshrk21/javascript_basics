import fs from "fs";
import path from "path";

console.log("in app.js....");
const dirpath = path.join(process.cwd(), "./file_handling/text.txt");
console.log(dirpath);
const content = fs.readFileSync(dirpath, "utf8");
console.log(content);
