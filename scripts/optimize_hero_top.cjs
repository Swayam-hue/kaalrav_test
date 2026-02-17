const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const run = async () => {
    const images = [
        {
            input: path.join(__dirname, '../public/images/HeroImageTop.png'),
            output: path.join(__dirname, '../public/images/HeroImageTop.webp')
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
                .webp({ quality: 80 })
                .toFile(img.output);
            console.log(`Saved to: ${img.output}`);
        } catch (err) {
            console.error('Error optimizing:', err);
        }
    }
};

run();
