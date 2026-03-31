import React, { useRef, useState } from "react";

function CameraCapture() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraOn(true);
      setResult("");
    } catch (error) {
      console.error(error);
      alert("Camera permission denied or not available");
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    setCameraOn(false);
  };

  // Capture image
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const width = video.videoWidth;
    const height = video.videoHeight;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, width, height);

    const imageData = canvas.toDataURL("image/png");
    setImagePreview(imageData);
  };

  // Upload image to backend
  const uploadImage = () => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    setLoading(true);
    setResult("");

    canvas.toBlob(async (blob) => {
      try {
        const formData = new FormData();
        formData.append("file", blob, "image.png");

        const response = await fetch("http://localhost:8080/currency/detect", {
          method: "POST",
          body: formData,
        });

        const data = await response.text(); // or .json()
        setResult(data);
      } catch (error) {
        console.error(error);
        setResult("Error sending image");
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>📷 Camera - Fake Currency Detection</h2>

      {/* Camera Buttons */}
      {!cameraOn ? (
        <button onClick={startCamera}>Start Camera</button>
      ) : (
        <button onClick={stopCamera}>Stop Camera</button>
      )}

      {/* Video Preview */}
      <div style={{ marginTop: "20px" }}>
        <video
          ref={videoRef}
          autoPlay
          style={{
            width: "320px",
            height: "240px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Capture Button */}
      <div style={{ marginTop: "10px" }}>
        <button onClick={capturePhoto} disabled={!cameraOn}>
          Capture
        </button>
      </div>

      {/* Hidden Canvas */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* Image Preview */}
      {imagePreview && (
        <div style={{ marginTop: "20px" }}>
          <h3>Captured Image</h3>
          <img
            src={imagePreview}
            alt="preview"
            style={{
              width: "320px",
              borderRadius: "10px",
              border: "1px solid #ccc",
            }}
          />

          <div style={{ marginTop: "10px" }}>
            <button onClick={uploadImage}>
              {loading ? "Processing..." : "Detect Currency"}
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div style={{ marginTop: "20px", fontWeight: "bold" }}>
          Result: {result}
        </div>
      )}
    </div>
  );
}

export default CameraCapture;