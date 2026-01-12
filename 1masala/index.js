const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const reset = document.getElementById("reset");

let player = "X";
let stop = false;

cells.forEach(cell => {
  cell.onclick = () => {
    if (cell.textContent === "" && !stop) {
      cell.textContent = player;
      tekshir();
      player = player === "X" ? "O" : "X";
      status.textContent = "Navbat: " + player;
    }
  };
});

function tekshir() {
  const win = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  win.forEach(i => {
    if (
      cells[i[0]].textContent &&
      cells[i[0]].textContent === cells[i[1]].textContent &&
      cells[i[0]].textContent === cells[i[2]].textContent
    ) {
      status.textContent = cells[i[0]].textContent + " yutdi!";
      stop = true;
    }
  });
}

reset.onclick = () => {
  cells.forEach(c => c.textContent = "");
  player = "X";
  stop = false;
  status.textContent = "Navbat: X";
};
