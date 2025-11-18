# Pixel Webcam

A vanilla JavaScript web application that captures webcam video and renders it as a customizable grid of colored pixels in real-time.

## Features

- Real-time webcam capture and pixelated rendering
- Multiple camera support with device switching
- Dynamic grid scale (0.1x to 3x)
- Randomized pixel shuffling effect
- Hue rotation effect (0-360°)
- Blur effect (0-20px)
- Manual grid size control (rows and columns)
- Responsive design that maintains camera aspect ratio
- Hardware-accelerated effects for 60fps performance

## Technology

- Vanilla JavaScript (ES6 modules)
- HTML5 Canvas API
- WebRTC MediaDevices API
- CSS filters for effects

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
3. **Camera selector** - Switch between available cameras (appears only with multiple cameras)
4. **Scale slider** - Adjust pixel resolution (0.1x = large pixels, 3x = small pixels)
5. **Hue slider** - Rotate colors through the spectrum (0-360°)
6. **Blur slider** - Add blur effect for artistic looks (0-20px)
7. **Randomize checkbox** - Shuffle pixel positions for a scrambled effect
8. **Rows/Columns** - Manually fine-tune grid size
9. Display automatically adapts to window size while maintaining aspect ratio

## Browser Support

Optimized for modern versions of Chromium and WebKit browsers. Also compatible with Firefox.
