const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

document.addEventListener("mousemove", function(e){

mouseX = e.clientX;
mouseY = e.clientY;

dot.style.left = mouseX + "px";
dot.style.top = mouseY + "px";

});

function animateRing(){

ringX += (mouseX - ringX) * 0.1;
ringY += (mouseY - ringY) * 0.1;

ring.style.left = ringX + "px";
ring.style.top = ringY + "px";

requestAnimationFrame(animateRing);

}

animateRing();