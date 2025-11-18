// UI Controller - handles user interactions
export class UIController {
  constructor(elements) {
    this.toggleBtn = document.getElementById(elements.toggleBtn);
    this.controlsPanel = document.getElementById(elements.controlsPanel);
    this.cameraSelect = document.getElementById(elements.cameraSelect);
    this.cameraSelectGroup = document.getElementById(
      elements.cameraSelectGroup
    );
    this.scaleInput = document.getElementById(elements.scaleInput);
    this.scaleValue = document.getElementById(elements.scaleValue);
    this.hueInput = document.getElementById(elements.hueInput);
    this.hueValue = document.getElementById(elements.hueValue);
    this.blurInput = document.getElementById(elements.blurInput);
    this.blurValue = document.getElementById(elements.blurValue);
    this.randomizeCheckbox = document.getElementById(
      elements.randomizeCheckbox
    );
    this.rowsInput = document.getElementById(elements.rowsInput);
    this.colsInput = document.getElementById(elements.colsInput);

    this.gridChangeCallback = null;
    this.scaleChangeCallback = null;
    this.hueChangeCallback = null;
    this.blurChangeCallback = null;
    this.cameraChangeCallback = null;
    this.randomizeChangeCallback = null;

    // Store default grid values for scaling
    this.defaultRows = 20;
    this.defaultCols = 30;

    this.setupEventListeners();
  }

  setupEventListeners() {
    // Toggle controls visibility
    this.toggleBtn.addEventListener("click", () => {
      this.controlsPanel.classList.toggle("hidden");
    });

    // Handle camera changes
    this.cameraSelect.addEventListener("change", () => {
      this.handleCameraChange();
    });

    // Handle scale changes
    this.scaleInput.addEventListener("input", () => {
      this.handleScaleChange();
    });

    // Handle hue rotation changes
    this.hueInput.addEventListener("input", () => {
      this.handleHueChange();
    });

    // Handle blur changes
    this.blurInput.addEventListener("input", () => {
      this.handleBlurChange();
    });

    // Handle randomize toggle
    this.randomizeCheckbox.addEventListener("change", () => {
      this.handleRandomizeChange();
    });

    // Handle manual grid size changes (resets scale)
    this.rowsInput.addEventListener("input", () => {
      this.resetScale();
      this.handleGridChange();
    });

    this.colsInput.addEventListener("input", () => {
      this.resetScale();
      this.handleGridChange();
    });

    // Also update on Enter key
    [this.rowsInput, this.colsInput].forEach((input) => {
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          this.resetScale();
          this.handleGridChange();
        }
      });
    });
  }

  handleScaleChange() {
    const scale = parseFloat(this.scaleInput.value);
    this.scaleValue.textContent = scale.toFixed(1);

    if (this.scaleChangeCallback) {
      this.scaleChangeCallback(scale);
    }
  }

  handleCameraChange() {
    const deviceId = this.cameraSelect.value;

    if (this.cameraChangeCallback) {
      this.cameraChangeCallback(deviceId);
    }
  }

  handleHueChange() {
    const hue = parseInt(this.hueInput.value, 10);
    this.hueValue.textContent = hue;

    if (this.hueChangeCallback) {
      this.hueChangeCallback(hue);
    }
  }

  handleBlurChange() {
    const blur = parseInt(this.blurInput.value, 10);
    this.blurValue.textContent = blur;

    if (this.blurChangeCallback) {
      this.blurChangeCallback(blur);
    }
  }

  handleRandomizeChange() {
    const isRandomized = this.randomizeCheckbox.checked;

    if (this.randomizeChangeCallback) {
      this.randomizeChangeCallback(isRandomized);
    }
  }

  resetScale() {
    this.scaleInput.value = 1;
    this.scaleValue.textContent = "1.0";
  }

  handleGridChange() {
    const rows = parseInt(this.rowsInput.value, 10);
    const cols = parseInt(this.colsInput.value, 10);

    if (isNaN(rows) || isNaN(cols) || rows < 1 || cols < 1) {
      return;
    }

    if (this.gridChangeCallback) {
      this.gridChangeCallback(rows, cols);
    }
  }

  onGridSizeChange(callback) {
    this.gridChangeCallback = callback;
  }

  onScaleChange(callback) {
    this.scaleChangeCallback = callback;
  }

  onHueChange(callback) {
    this.hueChangeCallback = callback;
  }

  onBlurChange(callback) {
    this.blurChangeCallback = callback;
  }

  onCameraChange(callback) {
    this.cameraChangeCallback = callback;
  }

  onRandomizeChange(callback) {
    this.randomizeChangeCallback = callback;
  }

  populateCameras(cameras, currentDeviceId) {
    // Clear existing options
    this.cameraSelect.innerHTML = "";

    if (cameras.length <= 1) {
      // Hide camera selector if only one camera
      this.cameraSelectGroup.style.display = "none";
      return;
    }

    // Show camera selector
    this.cameraSelectGroup.style.display = "flex";

    // Populate options
    cameras.forEach((camera, index) => {
      const option = document.createElement("option");
      option.value = camera.deviceId;
      option.textContent = camera.label || `Camera ${index + 1}`;

      if (camera.deviceId === currentDeviceId) {
        option.selected = true;
      }

      this.cameraSelect.appendChild(option);
    });
  }

  setDefaultGrid(rows, cols) {
    this.defaultRows = rows;
    this.defaultCols = cols;
  }

  getGridSize() {
    return {
      rows: parseInt(this.rowsInput.value, 10),
      cols: parseInt(this.colsInput.value, 10),
    };
  }

  setGridSize(rows, cols) {
    this.rowsInput.value = rows;
    this.colsInput.value = cols;
  }
}
