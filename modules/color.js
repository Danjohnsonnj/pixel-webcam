// Color processing utilities - modular for easy enhancement
export class ColorProcessor {
  /**
   * Calculate average color from image data array
   * Balances color accuracy and brightness
   * @param {Uint8ClampedArray} data - Image data array (RGBA format)
   * @param {number} startX - Starting x coordinate
   * @param {number} startY - Starting y coordinate
   * @param {number} blockWidth - Width of the block
   * @param {number} blockHeight - Height of the block
   * @param {number} sourceWidth - Width of source image
   * @returns {object} RGB color object
   */
  static getAverageColor(
    data,
    startX,
    startY,
    blockWidth,
    blockHeight,
    sourceWidth
  ) {
    let r = 0,
      g = 0,
      b = 0;
    let count = 0;

    // Sample every pixel in the block
    for (let y = 0; y < blockHeight; y++) {
      for (let x = 0; x < blockWidth; x++) {
        const pixelX = Math.floor(startX + x);
        const pixelY = Math.floor(startY + y);
        const index = (pixelY * sourceWidth + pixelX) * 4;

        r += data[index];
        g += data[index + 1];
        b += data[index + 2];
        count++;
      }
    }

    // Return averaged RGB values
    return {
      r: Math.round(r / count),
      g: Math.round(g / count),
      b: Math.round(b / count),
    };
  }

  /**
   * Convert RGB object to CSS color string
   * @param {object} color - RGB color object
   * @returns {string} CSS color string
   */
  static toRGBString(color) {
    return `rgb(${color.r}, ${color.g}, ${color.b})`;
  }
}
