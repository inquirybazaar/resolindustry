
import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputDir = "public/frames2";
const outputDir = "public/frames2-webp";

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir)
    .filter((file) => file.endsWith(".png"))
    .sort();

for (const file of files) {
    const input = path.join(inputDir, file);
    const output = path.join(
        outputDir,
        file.replace(/\.png$/i, ".webp")
    );

    await sharp(input)
        .resize({
            width: 1600,
            withoutEnlargement: true,
        })
        .webp({
            quality: 78,
            effort: 5,
        })
        .toFile(output);

    console.log(`Converted: ${file}`);
}

console.log("All frames converted successfully!");
