// UI Controller - handles user interactions
export class UIController {
  constructor(elements) {
    this.toggleBtn = document.getElementById(elements.toggleBtn);
    this.controlsPanel = document.getElementById(elements.controlsPanel);
    this.scaleInput = document.getElementById(elements.scaleInput);
    this.scaleValue = document.getElementById(elements.scaleValue);
    this.hueInput = document.getElementById(elements.hueInput);
    this.hueValue = document.getElementById(elements.hueValue);
    this.rowsInput = document.getElementById(elements.rowsInput);
    this.colsInput = document.getElementById(elements.colsInput);

    this.gridChangeCallback = null;
    this.scaleChangeCallback = null;
    this.hueChangeCallback = null;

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

    // Handle scale changes
    this.scaleInput.addEventListener("input", () => {
      this.handleScaleChange();
    });

    // Handle hue rotation changes
    this.hueInput.addEventListener("input", () => {
      this.handleHueChange();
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

  handleHueChange() {
    const hue = parseInt(this.hueInput.value, 10);
    this.hueValue.textContent = hue;

    if (this.hueChangeCallback) {
      this.hueChangeCallback(hue);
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
