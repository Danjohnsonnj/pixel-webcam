// UI Controller - handles user interactions
export class UIController {
  constructor(elements) {
    this.toggleBtn = document.getElementById(elements.toggleBtn);
    this.controlsPanel = document.getElementById(elements.controlsPanel);
    this.rowsInput = document.getElementById(elements.rowsInput);
    this.colsInput = document.getElementById(elements.colsInput);

    this.gridChangeCallback = null;

    this.setupEventListeners();
  }

  setupEventListeners() {
    // Toggle controls visibility
    this.toggleBtn.addEventListener("click", () => {
      this.controlsPanel.classList.toggle("hidden");
    });

    // Handle grid size changes
    this.rowsInput.addEventListener("input", () => {
      this.handleGridChange();
    });

    this.colsInput.addEventListener("input", () => {
      this.handleGridChange();
    });

    // Also update on Enter key
    [this.rowsInput, this.colsInput].forEach((input) => {
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          this.handleGridChange();
        }
      });
    });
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
