import { useRef, useEffect, useState } from "react";

function Details() {

const videoRef = useRef(null);
const canvasRef = useRef(null);

const [drawing, setDrawing] = useState(false);

useEffect(() => {
navigator.mediaDevices.getUserMedia({ video: true })
  .then((stream) => {
    videoRef.current.srcObject = stream;
  })
  .catch((err) => {
    console.log("Camera error:", err);
  });
}, []);

function capturePhoto() {
const canvas = canvasRef.current;
const video = videoRef.current;

const ctx = canvas.getContext("2d");

ctx.drawImage(video, 0, 0, 400, 300);
}

function startDrawing(e) {

setDrawing(true);

const ctx = canvasRef.current.getContext("2d");

ctx.beginPath();
ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);

}

function draw(e) {

if (!drawing) return;

const ctx = canvasRef.current.getContext("2d");

ctx.lineWidth = 2;
ctx.lineCap = "round";

ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
ctx.stroke();

}

function stopDrawing() {
setDrawing(false);
}

function saveImage() {

const image = canvasRef.current.toDataURL("image/png");

console.log("Merged Image:", image);

alert("Merged image saved. Check console.");

}

return (

<div style={{ padding: "20px" }}>

  <h2>Identity Verification</h2>

  <video
    ref={videoRef}
    autoPlay
    width="400"
    height="300"
    style={{ border: "1px solid black" }}
  />

  <br /><br />

  <button onClick={capturePhoto}>
    Capture Photo
  </button>

  <br /><br />

  <p>Sign on the image below:</p>

  <canvas
    ref={canvasRef}
    width="400"
    height="300"
    style={{ border: "1px solid black" }}
    onMouseDown={startDrawing}
    onMouseMove={draw}
    onMouseUp={stopDrawing}
    onMouseLeave={stopDrawing}
  />

  <br /><br />

  <button onClick={saveImage}>
    Save Merged Image
  </button>

</div>


);

}

export default Details;
