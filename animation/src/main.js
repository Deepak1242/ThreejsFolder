import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger);


// Initialize a new Lenis instance for smooth scrolling
const lenis = new Lenis();

// Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
lenis.on('scroll', ScrollTrigger.update);

// Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
// This ensures Lenis's smooth scroll animation updates on each GSAP tick
gsap.ticker.add((time) => {
  lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);

const canvas = document.getElementById("videoCanvas");
const context = canvas.getContext("2d");

canvas.width = 1920; // match your frame size
canvas.height = 1080;

const frameCount = 1345; // total exported frames
const currentFrame = (i) => `frames/frame_${String(i).padStart(4, "0")}.jpg`;

const images = [];
let imagesLoaded = 0;
let img = new Image();

for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);

  img.onload = () => {
    imagesLoaded++;
    if (imagesLoaded === frameCount) {
      render(1); // draw first frame when ready
    }
  };
}

function render(index) {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(images[index], 0, 0, canvas.width, canvas.height);
}

let obj = { frame: 0 };

gsap.to(obj, {
  frame: frameCount - 1,
  snap: "frame", // ensures integer frames
  ease: "none",
  scrollTrigger: {
    trigger: canvas,
    start: "top top",
   end: "+=4000",
    scrub: true,
    pin: true,
  },
  onUpdate: () => render(obj.frame),
});
