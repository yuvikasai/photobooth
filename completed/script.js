const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const photostrips = document.getElementById("photostrips");
const countdownEl = document.getElementById("countdown");
const message = document.getElementById("message");
const stripBtn = document.getElementById("strip");
const shutterSound = new Audio("../assets/click.wav");

let capturing = false;

// Step 1
async function startCamera() {
  try {
    const stream =
      await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });


    video.srcObject = stream;
  } catch (error) {
    message.textContent =
      "Camera access failed.";
  }

}

// Step 2
const delay = ms =>
  new Promise(resolve =>
    setTimeout(resolve, ms)
  );


// Step 2
async function countdown() {
  for (let count = 3; count > 0; count--) {
    countdownEl.textContent = `${count}`;
    countdownEl.style.opacity = "1";


    await delay(1000);
  }


  countdownEl.style.opacity = "0";
  countdownEl.textContent = "";
}


// Step 3
function captureFrame() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");

  ctx.drawImage(
    video,
    0,
    0,
    canvas.width,
    canvas.height
  );

  playShutter();

  return canvas.toDataURL("image/png");
}

// Step 4
function playShutter() {
  shutterSound.currentTime = 0;
  shutterSound.play();
}

// Step 6
async function createPhotostripCanvas(images) {
  const loaded = await Promise.all(
    images.map(
      src =>
        new Promise(resolve => {
          const img = new Image();

          img.onload = () => resolve(img);
          img.src = src;
        })
    )
  );

  const gap = 20;
  const padding = 20;

  const width = loaded[0].width + padding * 2;

  const height =
    loaded.reduce(
      (sum, img) => sum + img.height,
      0
    ) +
    gap * (loaded.length - 1) +
    padding * 2;

  const stripCanvas =
    document.createElement("canvas");

  stripCanvas.width = width;
  stripCanvas.height = height;

  const context =
    stripCanvas.getContext("2d");

  context.fillStyle = "#ffffff";
  context.fillRect(
    0,
    0,
    width,
    height
  );

  let y = padding;

  loaded.forEach(image => {
    context.drawImage(
      image,
      padding,
      y
    );

    y += image.height + gap;
  });

  return stripCanvas;
}


// Step 5
stripBtn.onclick = async () => {
  if (capturing) return;

  capturing = true;

  const images = [];

  for (let i = 0; i < 4; i++) {
    await countdown();

    images.push(captureFrame());

    if (i < 3) {
      await delay(3000);
    }
  }

const strip = document.createElement("div");

strip.innerHTML = `
<div class="strip-frame">
  ${images
    .map(
      image =>
        `<img src="${image}" alt="Photostrip photo">`
    )
    .join("")}
</div>
`;

photostrips.innerHTML = '';
photostrips.prepend(strip);

const stripCanvas =
  await createPhotostripCanvas(images);

const link =
  document.createElement("a");

link.download = "photostrip.png";

link.href =
  stripCanvas.toDataURL("image/png");

link.click();

  capturing = false;
};

startCamera();