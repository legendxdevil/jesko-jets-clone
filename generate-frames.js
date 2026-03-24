const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

async function createSequence(folder, count, baseR, baseG, baseB) {
  const dir = path.join(__dirname, 'public', folder);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  for (let i = 1; i <= count; i++) {
    const r = Math.min(255, baseR + i);
    const g = Math.min(255, baseG + Math.floor(i * 1.5));
    const b = Math.min(255, baseB + Math.floor(i * 0.5));
    const hex = Jimp.rgbaToInt(r, g, b, 255);
    
    // Generating extremely small images (16x16) for ultimate performance 
    // The canvas will naturally upscale them to fit the screen
    const img = new Jimp(16, 16, hex);
    const filename = String(i).padStart(4, '0') + '.jpg';
    await img.writeAsync(path.join(dir, filename));
  }
}

async function run() {
  console.log('Generating artificial frames for sequence-1 and sequence-2...');
  await createSequence('sequence-1', 120, 10, 15, 20); // Dark grayish-blue clouds
  await createSequence('sequence-2', 90, 20, 20, 30);  // Darker steel blue jet morph
  console.log('Frames successfully generated!');
}
run();
