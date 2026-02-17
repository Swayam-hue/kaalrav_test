const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const run = async () => {
    const inputPath = path.join(__dirname, '../src/assets/profile/20260127_152608 - Diya Mallick.jpg');
    const outputPath = path.join(__dirname, '../src/assets/profile/20260127_152608 - Diya Mallick.webp');

    console.log(`Fixing orientation for: ${inputPath}`);

    try {
        await sharp(inputPath)
            .rotate() // Auto-orient based on EXIF
            .resize({ width: 500, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(outputPath);
        console.log(`Fixed and saved to: ${outputPath}`);
    } catch (err) {
        console.error('Error fixing orientation:', err);
    }
};

run();
