// Main application entry point
import { WebcamCapture } from "./modules/webcam.js";
import { PixelRenderer } from "./modules/renderer.js";
import { UIController } from "./modules/ui.js";

class PixelWebcamApp {
  constructor() {
    this.webcam = null;
    this.renderer = null;
    this.ui = null;
    this.animationFrameId = null;
  }

  async init() {
    try {
      // Initialize modules
      this.webcam = new WebcamCapture("webcam");
      this.renderer = new PixelRenderer("pixelCanvas");
      this.ui = new UIController({
        toggleBtn: "toggleControls",
        controlsPanel: "controls",
        cameraSelect: "cameraSelect",
        cameraSelectGroup: "cameraSelectGroup",
        scaleInput: "gridScale",
        scaleValue: "scaleValue",
        hueInput: "hueRotate",
        hueValue: "hueValue",
        blurInput: "blurAmount",
        blurValue: "blurValue",
        randomizeCheckbox: "randomize",
        rowsInput: "gridRows",
        colsInput: "gridCols",
      });

      // Set up event listeners
      this.setupEventListeners();

      // Start webcam
      await this.webcam.start();

      // Wait for video metadata to load
      await this.webcam.waitForVideo();

      // Enumerate cameras and populate selector
      const cameras = await this.webcam.enumerateCameras();
      this.ui.populateCameras(cameras, this.webcam.currentDeviceId);

      // Initialize renderer with video dimensions
      const { videoWidth, videoHeight } = this.webcam.getVideoDimensions();
      this.renderer.setVideoDimensions(videoWidth, videoHeight);
      this.renderer.updateCanvasSize();

      // Sync UI inputs with calculated grid
      this.ui.setDefaultGrid(
        this.renderer.defaultGridRows,
        this.renderer.defaultGridCols
      );
      this.ui.setGridSize(this.renderer.gridRows, this.renderer.gridCols);

      // Start rendering loop
      this.startRenderLoop();

      console.log("Pixel Webcam initialized successfully");
    } catch (error) {
      console.error("Failed to initialize:", error);
      alert(
        "Failed to access webcam. Please ensure you have granted camera permissions."
      );
    }
  }

  setupEventListeners() {
    // Camera changes
    this.ui.onCameraChange(async (deviceId) => {
      await this.switchCamera(deviceId);
    });

    // Scale changes
    this.ui.onScaleChange((scale) => {
      this.renderer.applyScale(scale);
      this.ui.setGridSize(this.renderer.gridRows, this.renderer.gridCols);
    });

    // Hue rotation changes
    this.ui.onHueChange((hue) => {
      this.renderer.applyHueRotation(hue);
    });

    // Blur changes
    this.ui.onBlurChange((blur) => {
      this.renderer.applyBlur(blur);
    });

    // Randomize changes
    this.ui.onRandomizeChange((enabled) => {
      this.renderer.setRandomize(enabled);
    });

    // Manual grid size changes
    this.ui.onGridSizeChange((rows, cols) => {
      this.renderer.setGridSize(rows, cols);
    });

    // Window resize
    window.addEventListener("resize", () => {
      this.renderer.updateCanvasSize();
    });

    // Handle visibility change to pause/resume when tab is hidden
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.stopRenderLoop();
      } else {
        this.startRenderLoop();
      }
    });
  }

  async switchCamera(deviceId) {
    try {
      // Stop current rendering
      this.stopRenderLoop();

      // Switch to new camera
      await this.webcam.start(deviceId);
      await this.webcam.waitForVideo();

      // Update renderer with new video dimensions
      const { videoWidth, videoHeight } = this.webcam.getVideoDimensions();
      this.renderer.setVideoDimensions(videoWidth, videoHeight);
      this.renderer.updateCanvasSize();

      // Update UI with new grid values
      this.ui.setDefaultGrid(
        this.renderer.defaultGridRows,
        this.renderer.defaultGridCols
      );
      this.ui.setGridSize(this.renderer.gridRows, this.renderer.gridCols);

      // Restart rendering
      this.startRenderLoop();

      console.log(`Switched to camera: ${deviceId}`);
    } catch (error) {
      console.error("Failed to switch camera:", error);
      alert("Failed to switch camera. Please try again.");
    }
  }

  startRenderLoop() {
    const render = () => {
      this.renderer.render(this.webcam.videoElement);
      this.animationFrameId = requestAnimationFrame(render);
    };
    render();
  }

  stopRenderLoop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
}

// Initialize app when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    const app = new PixelWebcamApp();
    app.init();
  });
} else {
  const app = new PixelWebcamApp();
  app.init();
}
