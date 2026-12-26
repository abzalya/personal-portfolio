// Use: npm run photograph -- path/to/first-light.jpg
// Makes a copy of 2400px on the long side and a copy 400px wide, both without GPS or other data from the file.
// Adds an entry to content/photographs.json. The words in that entry are written by hand.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const LIST = "content/photographs.json";
const source = process.argv[2];
if (!source) {
  console.error("Give the path of one photograph.");
  process.exit(1);
}

const name = path.parse(source).name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const file = `${name}.jpg`;
const jpeg = { quality: 82, mozjpeg: true };

// sharp leaves out all the data of the source file, and rotate() applies its orientation first.
fs.mkdirSync("public/photographs/full", { recursive: true });
fs.mkdirSync("public/photographs/small", { recursive: true });
const { width, height } = await sharp(source)
  .rotate()
  .flatten({ background: "#ffffff" })
  .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
  .jpeg(jpeg)
  .toFile(`public/photographs/full/${file}`);
await sharp(`public/photographs/full/${file}`)
  .resize({ width: 400 })
  .jpeg(jpeg)
  .toFile(`public/photographs/small/${file}`);

const list = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, "utf-8")) : [];
const old = list.find((photo) => photo.file === file);
if (old) {
  Object.assign(old, { width, height });
} else {
  list.push({
    file,
    name: "",
    place: "",
    year: "",
    takenOn: "",
    camera: "",
    subject: "",
    blackAndWhite: false,
    alt: "",
    width,
    height,
  });
}
fs.writeFileSync(LIST, JSON.stringify(list, null, 2) + "\n");
console.log(`${file}: ${width} by ${height}. Now fill in its entry in ${LIST}.`);
