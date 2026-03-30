const fs = require('fs');
const path = require('path');

function makeMonochrome(filePath) {
  const fullPath = path.join(__dirname, filePath);
  if (!fs.existsSync(fullPath)) return;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Standard blue
  content = content.replace(/#007aff/gi, '#000');
  content = content.replace(/rgba\(0,\s*122,\s*255/gi, 'rgba(0, 0, 0');
  
  // Secondary blues
  content = content.replace(/#00c6ff/gi, '#333');
  
  // Greens
  content = content.replace(/#34c759/gi, '#000');
  content = content.replace(/#28a745/gi, '#000');
  content = content.replace(/rgba\(52,\s*199,\s*89/gi, 'rgba(0, 0, 0');
  
  // Oranges
  content = content.replace(/#ff9500/gi, '#000');
  content = content.replace(/rgba\(255,\s*149,\s*0/gi, 'rgba(0, 0, 0');
  
  // Reds
  content = content.replace(/#ff3b30/gi, '#000');
  content = content.replace(/rgba\(255,\s*59,\s*48/gi, 'rgba(0, 0, 0');

  fs.writeFileSync(fullPath, content);
  console.log(`Processed ${filePath}`);
}

makeMonochrome('src/AdminPortal.jsx');
makeMonochrome('src/StudentPortal.jsx');
makeMonochrome('src/index.css');
makeMonochrome('src/Login.jsx');
