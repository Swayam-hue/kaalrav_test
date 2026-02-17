const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const run = async () => {
    const images = [
        {
            input: path.join(__dirname, '../src/assets/swaglok.png'),
            output: path.join(__dirname, '../src/assets/swaglok.webp')
        },
        {
            input: path.join(__dirname, '../src/assets/sikkimCab.png'),
            output: path.join(__dirname, '../src/assets/sikkimCab.webp')
        },
        {
            input: path.join(__dirname, '../src/assets/coca_cola_sponsor_gprgws.png'),
            output: path.join(__dirname, '../src/assets/coca_cola_sponsor_gprgws.webp')
        }
    ];

    for (const img of images) {
        if (!fs.existsSync(img.input)) {
            console.log(`Skipping ${img.input} (not found)`);
            continue;
        }
        console.log(`Optimizing: ${img.input}`);
        try {
            await sharp(img.input)
                .resize({ width: 500, withoutEnlargement: true }) // Resize to reasonable max width
                .webp({ quality: 80 })
                .toFile(img.output);
            console.log(`Saved to: ${img.output}`);
        } catch (err) {
            console.error('Error optimizing:', err);
        }
    }
};

run();
