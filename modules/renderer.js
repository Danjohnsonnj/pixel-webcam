// Pixel rendering module - handles canvas operations and grid rendering
import { ColorProcessor } from "./color.js";

export class PixelRenderer {
  constructor(canvasElementId) {
    this.canvas = document.getElementById(canvasElementId);
    this.ctx = this.canvas.getContext("2d", {
      alpha: false,
    });

    // Disable image smoothing for crisp pixels
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.mozImageSmoothingEnabled = false;
    this.ctx.webkitImageSmoothingEnabled = false;
    this.ctx.msImageSmoothingEnabled = false;

    // Video dimensions
    this.videoWidth = 0;
    this.videoHeight = 0;

    // Grid settings
    this.gridRows = 20;
    this.gridCols = 30;

    // Store default grid for scaling
    this.defaultGridRows = 20;
    this.defaultGridCols = 30;

    // Store filter values for combining multiple filters
    this.hueRotation = 0;
    this.blurAmount = 0;

    // Randomization
    this.isRandomized = false;
    this.coordinateMap = [];

    // Off-screen canvas for video sampling
    this.offscreenCanvas = document.createElement("canvas");
    this.offscreenCtx = this.offscreenCanvas.getContext("2d", {
      alpha: false,
      willReadFrequently: true, // Optimize for frequent getImageData calls
    });

    // Performance tracking
    this.lastFrameTime = 0;
    this.frameCount = 0;
  }

  setVideoDimensions(width, height) {
    this.videoWidth = width;
    this.videoHeight = height;
    this.offscreenCanvas.width = width;
    this.offscreenCanvas.height = height;

    // Calculate default grid based on viewport and video aspect ratio
    this.calculateDefaultGrid();
  }

  calculateDefaultGrid() {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const videoAspectRatio = this.videoWidth / this.videoHeight;

    // Set the larger dimension to 100
    if (viewportWidth > viewportHeight) {
      // Landscape viewport
      this.gridCols = 100;
      this.gridRows = Math.ceil(100 / videoAspectRatio);
    } else {
      // Portrait viewport
      this.gridRows = 100;
      this.gridCols = Math.ceil(100 * videoAspectRatio);
    }

    // Store as defaults for scaling
    this.defaultGridRows = this.gridRows;
    this.defaultGridCols = this.gridCols;

    console.log(
      `Default grid calculated: ${this.gridRows} rows x ${this.gridCols} cols`
    );
  }

  applyScale(scale) {
    this.gridRows = Math.max(1, Math.round(this.defaultGridRows * scale));
    this.gridCols = Math.max(1, Math.round(this.defaultGridCols * scale));
    this.updateCanvasSize();
    this.generateCoordinateMap(); // Regenerate map when grid size changes
    console.log(
      `Grid scaled to: ${this.gridRows} rows x ${this.gridCols} cols (${scale}x)`
    );
  }

  applyHueRotation(degrees) {
    this.hueRotation = degrees;
    this.updateFilters();
  }

  applyBlur(pixels) {
    this.blurAmount = pixels;
    this.updateFilters();
  }

  setRandomize(enabled) {
    this.isRandomized = enabled;
    if (enabled) {
      this.generateCoordinateMap();
    }
    console.log(`Randomize: ${enabled ? "enabled" : "disabled"}`);
  }

  generateCoordinateMap() {
    // Create array of all grid coordinates
    const totalCells = this.gridRows * this.gridCols;
    const coordinates = [];

    for (let row = 0; row < this.gridRows; row++) {
      for (let col = 0; col < this.gridCols; col++) {
        coordinates.push({ row, col });
      }
    }

    // Shuffle using Fisher-Yates algorithm
    for (let i = totalCells - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [coordinates[i], coordinates[j]] = [coordinates[j], coordinates[i]];
    }

    this.coordinateMap = coordinates;
  }

  updateFilters() {
    const filters = [];

    if (this.hueRotation !== 0) {
      filters.push(`hue-rotate(${this.hueRotation}deg)`);
    }

    if (this.blurAmount !== 0) {
      filters.push(`blur(${this.blurAmount}px)`);
    }

    this.canvas.style.filter = filters.length > 0 ? filters.join(" ") : "none";
  }

  setGridSize(rows, cols) {
    this.gridRows = Math.max(1, Math.min(200, rows));
    this.gridCols = Math.max(1, Math.min(200, cols));
    this.generateCoordinateMap(); // Regenerate map when grid size changes
    console.log(`Grid size updated: ${this.gridRows}x${this.gridCols}`);
    this.updateCanvasSize();
  }

  updateCanvasSize() {
    if (!this.videoWidth || !this.videoHeight) return;

    const videoAspectRatio = this.videoWidth / this.videoHeight;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const windowAspectRatio = windowWidth / windowHeight;

    let canvasWidth, canvasHeight;

    // Maintain aspect ratio while fitting in viewport
    if (windowAspectRatio > videoAspectRatio) {
      // Window is wider than video
      canvasHeight = windowHeight;
      canvasWidth = canvasHeight * videoAspectRatio;
    } else {
      // Window is taller than video
      canvasWidth = windowWidth;
      canvasHeight = canvasWidth / videoAspectRatio;
    }

    // Set canvas resolution to match grid for crisp pixels
    this.canvas.width = this.gridCols;
    this.canvas.height = this.gridRows;

    // Set display size via CSS
    this.canvas.style.width = `${canvasWidth}px`;
    this.canvas.style.height = `${canvasHeight}px`;
  }

  render(videoElement) {
    if (!videoElement || videoElement.readyState < 2) {
      console.warn("Video not ready:", videoElement?.readyState);
      return;
    }

    // Log first pixel color to see if video is actually changing
    if (this.frameCount % 60 === 0) {
      console.log(
        `Frame ${this.frameCount}: canvas=${this.canvas.width}x${
          this.canvas.height
        }, video time=${videoElement.currentTime.toFixed(2)}s`
      );
    }

    // Draw current video frame to offscreen canvas
    this.offscreenCtx.drawImage(
      videoElement,
      0,
      0,
      this.videoWidth,
      this.videoHeight
    );

    // Get image data from offscreen canvas
    const imageData = this.offscreenCtx.getImageData(
      0,
      0,
      this.videoWidth,
      this.videoHeight
    );

    // Calculate block dimensions
    const blockWidth = this.videoWidth / this.gridCols;
    const blockHeight = this.videoHeight / this.gridRows;

    // Clear canvas
    this.ctx.clearRect(0, 0, this.gridCols, this.gridRows);

    // Render each grid cell
    for (let row = 0; row < this.gridRows; row++) {
      for (let col = 0; col < this.gridCols; col++) {
        // Determine source coordinates (where to sample from video)
        let sourceRow = row;
        let sourceCol = col;

        if (this.isRandomized && this.coordinateMap.length > 0) {
          // Use randomized coordinate mapping
          const index = row * this.gridCols + col;
          const sourceCoord = this.coordinateMap[index];
          sourceRow = sourceCoord.row;
          sourceCol = sourceCoord.col;
        }

        const startX = sourceCol * blockWidth;
        const startY = sourceRow * blockHeight;

        // Get average color for this block
        const color = ColorProcessor.getAverageColor(
          imageData.data,
          startX,
          startY,
          blockWidth,
          blockHeight,
          this.videoWidth
        );

        // Draw pixel block at destination position (row, col)
        this.ctx.fillStyle = ColorProcessor.toRGBString(color);
        this.ctx.fillRect(col, row, 1, 1);
      }
    }

    // Performance tracking
    this.frameCount++;
    const now = performance.now();
    if (now - this.lastFrameTime >= 1000) {
      const fps = this.frameCount;
      this.frameCount = 0;
      this.lastFrameTime = now;
      console.log(`FPS: ${fps}`);
    }
  }
}
