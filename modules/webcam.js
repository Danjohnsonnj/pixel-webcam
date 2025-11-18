// Webcam capture module - handles MediaDevices API
export class WebcamCapture {
  constructor(videoElementId) {
    this.videoElement = document.getElementById(videoElementId);
    this.stream = null;
    this.currentDeviceId = null;
    this.availableCameras = [];
  }

  async enumerateCameras() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      this.availableCameras = devices.filter(
        (device) => device.kind === "videoinput"
      );
      return this.availableCameras;
    } catch (error) {
      console.error("Error enumerating cameras:", error);
      return [];
    }
  }

  async start(deviceId = null) {
    try {
      // Stop existing stream if any
      this.stop();

      const constraints = {
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          frameRate: { ideal: 60, max: 60 },
        },
        audio: false,
      };

      // If specific device requested, add deviceId constraint
      if (deviceId) {
        constraints.video.deviceId = { exact: deviceId };
        this.currentDeviceId = deviceId;
      }

      // Request webcam access with optimized constraints
      this.stream = await navigator.mediaDevices.getUserMedia(constraints);

      // Store the device ID from the stream if not already set
      if (!this.currentDeviceId && this.stream.getVideoTracks().length > 0) {
        const track = this.stream.getVideoTracks()[0];
        const settings = track.getSettings();
        this.currentDeviceId = settings.deviceId;
      }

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
