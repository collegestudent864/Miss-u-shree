const fs = require("fs");
const path = require("path");

const root = __dirname;
const photosDir = path.join(root, "photos");

const allowed = new Set([
  ".jpg", ".jpeg", ".png", ".gif",
  ".webp", ".avif", ".bmp"
]);

function collectImages(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap(entry => {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) return collectImages(fullPath);

      if (entry.isFile() &&
          allowed.has(path.extname(entry.name).toLowerCase())) {
        return [
          path.relative(root, fullPath)
            .split(path.sep).join("/")
        ];
      }

      return [];
    });
}

const assets = {
  photos: collectImages(photosDir),
  song: "music/our_song.mp3"
};

fs.writeFileSync(
  path.join(root, "assets.json"),
  JSON.stringify(assets, null, 2)
);

console.log(`Found ${assets.photos.length} photos.`);
