# Pixel Webcam

A vanilla JavaScript web application that captures webcam video and renders it as a customizable grid of colored pixels in real-time.

## Features

- Real-time webcam capture and pixelated rendering
- Adjustable grid size (rows and columns)
- Responsive design that maintains camera aspect ratio
- Modular architecture for easy customization
- Targets 60fps performance

## Technology

- Vanilla JavaScript (ES6 modules)
- HTML5 Canvas API
- WebRTC MediaDevices API
- Modern CSS

## Running the Project

Since this uses ES6 modules, serve it via HTTP:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx serve
```

Open `http://localhost:8000` in a modern browser (Chrome, Safari, Firefox).

## Project Structure

```
├── index.html              # Main HTML
├── styles.css              # Styling
├── main.js                 # Application entry point
└── modules/
    ├── webcam.js          # Camera capture
    ├── renderer.js        # Canvas rendering & grid system
    ├── color.js           # Color processing utilities
    └── ui.js              # User controls
```

## Usage

1. Grant camera permissions when prompted
2. Click the ⚙️ Controls button to show/hide settings
3. Adjust rows and columns to change the pixel grid size
4. The display automatically adapts to window size while maintaining aspect ratio

## Browser Support

Optimized for modern versions of Chromium and WebKit browsers. Also compatible with Firefox.
