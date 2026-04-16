export const processImageToBinary = (imageSrc, canvas) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const ctx = canvas.getContext('2d');
      
      const MAX_WIDTH = 1200;
      let width = img.width;
      let height = img.height;
      if (width > MAX_WIDTH) {
        height = Math.round((height * MAX_WIDTH) / width);
        width = MAX_WIDTH;
      }
      
      // Ultra-fine resolution to massively increase accuracy and visual understandability
      const charWidth = 2;
      const charHeight = 3;
      
      const cols = Math.floor(width / charWidth);
      const rows = Math.floor(height / charHeight);
      
      canvas.width = cols * charWidth;
      canvas.height = rows * charHeight;
      
      const offscreen = document.createElement('canvas');
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const oCtx = offscreen.getContext('2d');
      oCtx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      const imgData = oCtx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      
      // Calculate block map
      const blocks = [];
      for (let y = 0; y < rows; y++) {
        let row = [];
        for (let x = 0; x < cols; x++) {
          let rSum = 0, gSum = 0, bSum = 0;
          for (let by = 0; by < charHeight; by++) {
            for (let bx = 0; bx < charWidth; bx++) {
              let idx = ((y * charHeight + by) * canvas.width + (x * charWidth + bx)) * 4;
              rSum += data[idx];
              gSum += data[idx+1];
              bSum += data[idx+2];
            }
          }
          let count = charWidth * charHeight;
          row.push({
            r: Math.round(rSum / count),
            g: Math.round(gSum / count),
            b: Math.round(bSum / count),
            lum: (0.299 * (rSum / count)) + (0.587 * (gSum / count)) + (0.114 * (bSum / count))
          });
        }
        blocks.push(row);
      }

      // Fill output canvas with pure black
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw binary characters with gradient colors
      ctx.font = `${charHeight}px monospace`;
      ctx.textBaseline = 'top';

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let block = blocks[y][x];
          
          // Use luminance to decide 0 or 1, but draw with the actual color
          let char = block.lum > 127 ? '1' : '0';
          
          ctx.fillStyle = `rgb(${block.r}, ${block.g}, ${block.b})`;
          ctx.fillText(char, x * charWidth, y * charHeight);
        }
      }
      
      resolve();
    };
    img.onerror = (err) => reject(new Error("Failed to load image."));
    img.src = imageSrc;
  });
};
