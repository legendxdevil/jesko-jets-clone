const fs = require('fs');
const path = require('path');

function processFolder(folder) {
  const dir = path.join(__dirname, 'public', folder);
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    if (file.startsWith('ezgif-frame-')) {
      const newName = file.replace('ezgif-frame-', '0');
      const oldPath = path.join(dir, file);
      const newPath = path.join(dir, newName);
      
      if (fs.existsSync(newPath) && newPath !== oldPath) {
        fs.unlinkSync(newPath);
      }
      
      fs.renameSync(oldPath, newPath);
    }
  });
}

processFolder('sequence-1');
processFolder('sequence-2');
console.log('Successfully applied correct numbering to user frames.');
