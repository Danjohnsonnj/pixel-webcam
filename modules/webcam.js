// Webcam capture module - handles MediaDevices API
export class WebcamCapture {
  constructor(videoElementId) {
    this.videoElement = document.getElementById(videoElementId);
    this.stream = null;
  }

  async start() {
    try {
      // Request webcam access with optimized constraints
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          frameRate: { ideal: 60, max: 60 },
        },
        audio: false,
      });

      this.videoElement.srcObject = this.stream;

      // Explicitly play the video
      await this.videoElement.play();

      return this.stream;
    } catch (error) {
      console.error("Error accessing webcam:", error);
      throw new Error(`Webcam access denied: ${error.message}`);
    }
  }

  waitForVideo() {
    return new Promise((resolve) => {
      if (this.videoElement.readyState >= 2) {
        resolve();
      } else {
        this.videoElement.addEventListener(
          "loadedmetadata",
          () => {
            resolve();
          },
          { once: true }
        );
      }
    });
  }

  getVideoDimensions() {
    return {
      videoWidth: this.videoElement.videoWidth,
      videoHeight: this.videoElement.videoHeight,
    };
  }

  stop() {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
  }
}
