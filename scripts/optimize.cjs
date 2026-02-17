const sharp = require('sharp');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const fs = require('fs');
const path = require('path');

ffmpeg.setFfmpegPath(ffmpegPath);

const PUBLIC_DIR = path.join(__dirname, '../public');
const SRC_ASSETS_DIR = path.join(__dirname, '../src/assets');

const optimizeImage = async (filePath) => {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.png', '.jpg', '.jpeg'].includes(ext)) return;

    const output = filePath.replace(ext, '.webp');
    console.log(`Optimizing image: ${filePath} -> ${output}`);

    try {
        await sharp(filePath)
            .webp({ quality: 80 })
            .toFile(output);
        console.log(`Optimized ${filePath}`);
        // Optional: Delete original if needed, but keeping for safety for now
    } catch (err) {
        console.error(`Error optimizing ${filePath}:`, err);
    }
};

const optimizeVideo = (filePath) => {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.mp4', '.mov', '.webm'].includes(ext)) return;

    // Skip if already optimized (simple check)
    if (filePath.includes('_optimized')) return;

    const output = filePath.replace(ext, '_optimized.mp4');
    console.log(`Optimizing video: ${filePath} -> ${output}`);

    return new Promise((resolve, reject) => {
        ffmpeg(filePath)
            .videoCodec('libx264')
            .audioCodec('aac')
            .outputOptions([
                '-crf 28',         // Lower quality slightly for size
                '-preset slow',    // Better compression
                '-movflags +faststart' // Web optimization
            ])
            .on('end', () => {
                console.log(`Video optimized: ${output}`);
                // Rename original to _backup and new one to original name to replace in-place?
                // Let's replace in-place for seamless update, but keep backup
                const backup = filePath.replace(ext, `_backup${ext}`);
                fs.renameSync(filePath, backup);
                fs.renameSync(output, filePath);
                resolve();
            })
            .on('error', (err) => {
                console.error(`Error optimizing video ${filePath}:`, err);
                reject(err);
            })
            .save(output);
    });
};

const walk = async (dir, type) => {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            await walk(filePath, type);
        } else {
            if (type === 'image') await optimizeImage(filePath);
            if (type === 'video') await optimizeVideo(filePath);
        }
    }
};

const run = async () => {
    console.log('Starting optimization...');

    // Specific targets from plan
    const targets = [
        { file: 'public/images/Chakri.png', type: 'image' },
        { file: 'public/images/HeroImageBottom.png', type: 'image' },
        { file: 'src/assets/artistReveal.png', type: 'image' },
        { file: 'public/videos/homepage_1.mp4', type: 'video' },
        { file: 'public/videos/homepage_vid_2.mp4', type: 'video' }
    ];

    for (const t of targets) {
        const fullPath = path.join(__dirname, '..', t.file);
        if (fs.existsSync(fullPath)) {
            if (t.type === 'image') await optimizeImage(fullPath);
            if (t.type === 'video') await optimizeVideo(fullPath);
        } else {
            console.warn(`File not found: ${t.file}`);
        }
    }

    console.log('Optimization complete.');
};

run();
