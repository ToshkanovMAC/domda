const game = document.getElementById("game");
let topPos = 0;

const block = document.createElement("div");
block.className = "block";
block.style.left = "80px";
game.appendChild(block);

setInterval(() => {
  topPos += 20;
  block.style.top = topPos + "px";
  if (topPos >= 380) topPos = 0;
}, 500);
