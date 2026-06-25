const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const photostrips = document.getElementById("photostrips");
const countdownEl = document.getElementById("countdown");
const message = document.getElementById("message");
const stripBtn = document.getElementById("strip");

let capturing = false;

// Step 1
async function startCamera() {
  try {

    // TODO:
    // Request webcam access

    // TODO:
    // Connect stream to video element

  } catch (error) {

    // TODO:
    // Display camera access error

  }
}

// Step 2
const delay = ms => {

  // TODO:
  // Return a Promise that resolves after ms milliseconds

};

// Step 2
async function countdown() {

  // TODO:
  // Show 3, 2, 1 countdown

}

// Step 3
function captureFrame() {

  // TODO:
  // Draw current video frame to canvas

  // TODO:
  // Return image as PNG data URL

}

// Step 4
function playShutter() {

  // TODO:
  // Play shutter sound

}

// Step 6
async function createPhotostripCanvas(images) {

  // TODO:
  // Combine captured images into one strip

}

// Step 5
stripBtn.onclick = async () => {

  // TODO:
  // Capture four photos

  // TODO:
  // Display photostrip

  // TODO:
  // Add download functionality

};

startCamera();
