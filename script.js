// Part 1: Neural networks
let canvas = document.getElementById("networkCanvas");
let ctx = canvas.getContext("2d");

let network = "medium";
let squares = [1, 0, 1, 0, 1, 0, 1, 0, 1];

let answers = ["X", "O", "+"];
let parts = ["corner", "edge", "center"];
let squareParts = ["corner", "edge", "corner", "edge", "center", "edge", "corner", "edge", "corner"];

// which parts each answer is looking for
let answerParts = [
  ["corner", "center"],
  ["corner", "edge"],
  ["edge", "center"],
];

function squareX(i) {
  return 66 + (i % 3) * 104;
}

function squareY(i) {
  return 236 + Math.floor(i / 3) * 104;
}

function drawLine(x1, y1, x2, y2, isOn) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  if (isOn) {
    ctx.strokeStyle = "#2346b8";
    ctx.lineWidth = 5;
  } else {
    ctx.strokeStyle = "#c3c8d4";
    ctx.lineWidth = 2;
  }
  ctx.stroke();
}

function drawDot(x, y, size, color) {
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = "#15171c";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function dotColor(value) {
  if (value == 0) {
    return "white";
  }
  if (value < 1) {
    return "#91a2db";
  }
  return "#2346b8";
}

function drawNetwork() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // count how full each part of the drawing is, from 0 to 1
  let topCorners = (squares[0] + squares[2]) / 2;
  let bottomCorners = (squares[6] + squares[8]) / 2;
  let topBottomEdges = (squares[1] + squares[7]) / 2;
  let sideEdges = (squares[3] + squares[5]) / 2;
  let center = squares[4];
  let corners = (topCorners + bottomCorners) / 2;
  let edges = (topBottomEdges + sideEdges) / 2;

  let scoreX = corners + center - edges;
  let scoreO = corners + edges - center;
  let scorePlus = edges + center - corners;

  // turn the scores into percentages
  let powerX = Math.exp(scoreX * 2.5);
  let powerO = Math.exp(scoreO * 2.5);
  let powerPlus = Math.exp(scorePlus * 2.5);
  let total = powerX + powerO + powerPlus;
  let chances = [powerX / total, powerO / total, powerPlus / total];

  let rows = [156, 340, 524];
  let partValues = [corners, edges, center];

  if (network == "small") {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 3; j++) {
        let isOn = squares[i] == 1 && answerParts[j].includes(squareParts[i]);
        drawLine(squareX(i), squareY(i), 880, rows[j], isOn);
      }
    }
  }

  let partX = 540;
  if (network == "deep") {
    partX = 680;
  }

  if (network == "medium") {
    for (let i = 0; i < 9; i++) {
      let part = parts.indexOf(squareParts[i]);
      drawLine(squareX(i), squareY(i), partX, rows[part], squares[i] == 1);
    }
  }

  if (network == "deep") {
    let pieceRows = [84, 212, 340, 468, 596];
    let pieceValues = [topCorners, bottomCorners, topBottomEdges, sideEdges, center];
    let squareToPiece = [0, 2, 0, 3, 4, 3, 1, 2, 1];
    let pieceToPart = [0, 0, 1, 1, 2];

    for (let i = 0; i < 9; i++) {
      drawLine(squareX(i), squareY(i), 480, pieceRows[squareToPiece[i]], squares[i] == 1);
    }
    for (let i = 0; i < 5; i++) {
      drawLine(480, pieceRows[i], partX, rows[pieceToPart[i]], pieceValues[i] > 0);
    }
    for (let i = 0; i < 5; i++) {
      drawDot(480, pieceRows[i], 30, dotColor(pieceValues[i]));
    }
  }

  if (network != "small") {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let isOn = partValues[i] > 0 && answerParts[j].includes(parts[i]);
        drawLine(partX, rows[i], 880, rows[j], isOn);
      }
    }
    for (let i = 0; i < 3; i++) {
      drawDot(partX, rows[i], 34, dotColor(partValues[i]));
    }
  }

  for (let i = 0; i < 9; i++) {
    if (squares[i] == 1) {
      ctx.fillStyle = "#15171c";
    } else {
      ctx.fillStyle = "white";
    }
    ctx.fillRect(squareX(i) - 46, squareY(i) - 46, 92, 92);
    ctx.strokeStyle = "#15171c";
    ctx.lineWidth = 3;
    ctx.strokeRect(squareX(i) - 46, squareY(i) - 46, 92, 92);
  }

  for (let i = 0; i < 3; i++) {
    if (chances[i] > 0.5) {
      drawDot(880, rows[i], 52, "#ffe45c");
    } else {
      drawDot(880, rows[i], 52, "white");
    }
    ctx.fillStyle = "#15171c";
    ctx.textAlign = "center";
    ctx.font = "600 44px 'Public Sans', Arial";
    ctx.fillText(answers[i], 880, rows[i] + 16);
    ctx.textAlign = "left";
    ctx.font = "34px 'Public Sans', Arial";
    ctx.fillText(Math.round(chances[i] * 100) + "%", 952, rows[i] + 12);
  }
}

function setNetwork(name) {
  network = name;
  document.getElementById("btn-small").classList.remove("active");
  document.getElementById("btn-medium").classList.remove("active");
  document.getElementById("btn-deep").classList.remove("active");
  document.getElementById("btn-" + name).classList.add("active");
  drawNetwork();
}

function drawShape(shape) {
  if (shape == "X") {
    squares = [1, 0, 1, 0, 1, 0, 1, 0, 1];
  }
  if (shape == "O") {
    squares = [1, 1, 1, 1, 0, 1, 1, 1, 1];
  }
  if (shape == "+") {
    squares = [0, 1, 0, 1, 1, 1, 0, 1, 0];
  }
  if (shape == "clear") {
    squares = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  }
  drawNetwork();
}

function clickSquare(event) {
  // the canvas is drawn bigger than it looks, so scale the click to match
  let scale = canvas.width / canvas.clientWidth;
  let x = event.offsetX * scale;
  let y = event.offsetY * scale;

  for (let i = 0; i < 9; i++) {
    if (Math.abs(x - squareX(i)) < 50 && Math.abs(y - squareY(i)) < 50) {
      if (squares[i] == 1) {
        squares[i] = 0;
      } else {
        squares[i] = 1;
      }
    }
  }
  drawNetwork();
}

drawNetwork();
document.fonts.ready.then(drawNetwork);

// Part 2: Reading race
let wordWidths = [34, 46, 61, 52, 28, 31, 22, 40, 70, 57];
let timer;

for (let i = 0; i < 50; i++) {
  let word = document.createElement("div");
  word.className = "word";
  word.style.width = wordWidths[i % 10] + "px";
  document.getElementById("words").appendChild(word);
}

function fillShelf(id) {
  for (let i = 0; i < 14; i++) {
    let sheet = document.createElement("div");
    sheet.className = "sheet";
    document.getElementById(id).appendChild(sheet);
  }
}

fillShelf("books");
fillShelf("websites");
fillShelf("papers");

function startReading() {
  clearInterval(timer);
  let words = document.querySelectorAll(".word");
  let sheets = document.querySelectorAll(".sheet");
  let startTime = Date.now();

  for (let i = 0; i < words.length; i++) {
    words[i].classList.remove("read");
  }
  for (let i = 0; i < sheets.length; i++) {
    sheets[i].classList.remove("read");
  }

  timer = setInterval(function () {
    let seconds = (Date.now() - startTime) / 1000;

    // a person reads about 238 words a minute, the AI does 5 pages a second here
    let wordsRead = Math.min(Math.floor((seconds * 238) / 60), 33);
    let pagesRead = Math.min(Math.floor(seconds * 5), 42);

    for (let i = 0; i < wordsRead; i++) {
      words[i].classList.add("read");
    }
    for (let i = 0; i < pagesRead; i++) {
      sheets[i].classList.add("read");
    }

    document.getElementById("youCount").textContent = wordsRead + " words";
    document.getElementById("aiCount").textContent = pagesRead + " pages";

    if (pagesRead == 42) {
      clearInterval(timer);
      document.getElementById("readBtn").textContent = "Read again";
    }
  }, 50);
}

// Part 3: Finding the gap
let ideas = ["Fish oil", "Blood viscosity", "Platelets", "Raynaud's"];
let opened = [false, false, false, false, false, false];

function mentions(title, idea) {
  if (idea == 0) {
    // eicosapentaenoic acid comes from fish oil
    return title.includes("fish oil") || title.includes("eicosapentaenoic");
  }
  if (idea == 1) {
    return title.includes("blood viscosity");
  }
  if (idea == 2) {
    return title.includes("platelet");
  }
  return title.includes("raynaud");
}

function studiedTogether(a, b) {
  for (let i = 0; i < 6; i++) {
    let title = document.getElementById("paper" + i).textContent.toLowerCase();
    if (opened[i] && mentions(title, a) && mentions(title, b)) {
      return true;
    }
  }
  return false;
}

// a gap is two ideas that were never studied together but share a middle idea
function isGap(a, b) {
  if (studiedTogether(a, b)) {
    return false;
  }
  for (let middle = 0; middle < 4; middle++) {
    if (middle != a && middle != b) {
      if (studiedTogether(a, middle) && studiedTogether(middle, b)) {
        return true;
      }
    }
  }
  return false;
}

function drawMap() {
  let gaps = [];

  for (let i = 0; i < 4; i++) {
    document.getElementById("idea" + i).classList.remove("lit");
  }

  for (let a = 0; a < 4; a++) {
    for (let b = a + 1; b < 4; b++) {
      let link = document.getElementById("link" + a + b);
      link.classList.remove("studied");
      link.classList.remove("gap");

      if (studiedTogether(a, b)) {
        link.classList.add("studied");
        document.getElementById("idea" + a).classList.add("lit");
        document.getElementById("idea" + b).classList.add("lit");
      } else if (isGap(a, b)) {
        link.classList.add("gap");
        gaps.push(ideas[a] + " and " + ideas[b]);
      }
    }
  }

  let gapText = document.getElementById("gapText");
  if (!opened.includes(true)) {
    gapText.textContent = "Click the papers to read them";
  } else if (gaps.length == 0) {
    gapText.textContent = "No gap yet, keep reading";
  } else {
    gapText.textContent = "Gap found: " + gaps.join(", ");
  }

  if (opened.includes(false)) {
    document.getElementById("studyLink").style.display = "none";
  } else {
    document.getElementById("studyLink").style.display = "block";
  }
}

function readPaper(i) {
  opened[i] = !opened[i];
  document.getElementById("paper" + i).classList.toggle("active");
  drawMap();
}
