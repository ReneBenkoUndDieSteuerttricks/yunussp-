let state = "start";
let winner;
let playerAmount;
let playerNames = ["Seidl", "Kreidl", "Beidl", "Dreidl", "Feidl", "Geidl"];
let playerColors = ["skyblue", "yellow", "#795548", "pink", "cyan", "magenta"];
let score = {wins: 0, losses: 0};
let countdown;
let countdownInterval;
let timeoutTriggered = false;

function setup() {
  createCanvas(400, 400);
  showStartScreen();
}

function showStartScreen() {
  state = "start";
  background("blue");
  playerAmount = 0;
  timeoutTriggered = false;
  fill("black");
  textSize(25);
  textAlign(CENTER, CENTER);
  text("Choose Player amount:", width / 2, 40);
  let amounts = [3, 4, 5, 6];
  for (let i = 0; i < amounts.length; i++) {
    let x = (i % 2 === 0) ? width * 0.25 - 62.5 : width * 0.75 - 62.5;
    let y = (i < 2) ? height * 0.25 - 50 : height * 0.75 - 50;
    fill(["green", "orange", "purple", "red"][i]);
    rect(x, y, 125, 100);
    fill("black");
    textSize(30);
    text(amounts[i], x + 62.5, y + 50);
  }
}

function startCountdown() {
  countdown = playerAmount;
  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    countdown--;
    if (countdown <= 0) {
      clearInterval(countdownInterval);
      timeoutTriggered = true;
    }
  }, 1000);
}

function showGuessScreen() {
  state = "guess";
  background("blue");
  textAlign(CENTER, CENTER);
  timeoutTriggered = false;
  winner = int(random(playerAmount));
  startCountdown();
}

function draw() {
  if (state === "guess") {
    background("blue");
    textAlign(CENTER, CENTER);
    let cols = ceil(sqrt(playerAmount));
    let rows = ceil(playerAmount / cols);
    let boxW = 125;
    let boxH = 100;
    let xSpacing = (width - cols * boxW) / (cols + 1);
    let ySpacing = (height - rows * boxH - 50) / (rows + 1);
    for (let i = 0; i < playerAmount; i++) {
      let col = i % cols;
      let row = floor(i / cols);
      let x = xSpacing + col * (boxW + xSpacing);
      let y = 50 + ySpacing + row * (boxH + ySpacing);
      fill(playerColors[i]);
      rect(x, y, boxW, boxH);
      fill("black");
      textSize(20);
      text(playerNames[i], x + boxW / 2, y + boxH / 2);
    }
    fill("white");
    rect(150, 360, 100, 30);
    fill("black");
    textSize(15);
    text("Back", 200, 375);
    fill("black");
    textSize(50);
    if (!timeoutTriggered) {
      text(countdown, width / 2, height / 2);
    } else {
      text("host gschlofn?", width / 2, height / 2);
    }
    fill("white");
    textSize(15);
    textAlign(LEFT, TOP);
    text(`Wins: ${score.wins}`, 10, 10);
    text(`Losses: ${score.losses}`, 10, 30);
    text(`Players: ${playerAmount}`, 10, 50);
  }
}

function showWinScreen() {
  state = "win";
  score.wins++;
  background("green");
  fill("white");
  textSize(40);
  textAlign(CENTER, CENTER);
  text("Gewonnen!", width / 2, height / 2);
  fill("white");
  rect(150, 360, 100, 30);
  fill("black");
  textSize(15);
  text("Back", 200, 375);
}

function showLoseScreen() {
  state = "lose";
  score.losses++;
  background("red");
  fill("white");
  textSize(40);
  textAlign(CENTER, CENTER);
  text("Verloren!", width / 2, height / 2);
  fill("white");
  rect(150, 360, 100, 30);
  fill("black");
  textSize(15);
  text("Back", 200, 375);
}

function mousePressed() {
  if (state === "start") {
    let amounts = [3, 4, 5, 6];
    for (let i = 0; i < amounts.length; i++) {
      let x = (i % 2 === 0) ? width * 0.25 - 62.5 : width * 0.75 - 62.5;
      let y = (i < 2) ? height * 0.25 - 50 : height * 0.75 - 50;
      if (mouseX > x && mouseX < x + 125 && mouseY > y && mouseY < y + 100) {
        playerAmount = amounts[i];
        showGuessScreen();
      }
    }
  } else if (state === "guess") {
    if (!timeoutTriggered) {
      let cols = ceil(sqrt(playerAmount));
      let rows = ceil(playerAmount / cols);
      let boxW = 125;
      let boxH = 100;
      let xSpacing = (width - cols * boxW) / (cols + 1);
      let ySpacing = (height - rows * boxH - 50) / (rows + 1);
      for (let i = 0; i < playerAmount; i++) {
        let col = i % cols;
        let row = floor(i / cols);
        let x = xSpacing + col * (boxW + xSpacing);
        let y = 50 + ySpacing + row * (boxH + ySpacing);
        if (mouseX > x && mouseX < x + boxW && mouseY > y && mouseY < y + boxH) {
          clearInterval(countdownInterval);
          if (i === winner) showWinScreen();
          else showLoseScreen();
        }
      }
    }
    if (mouseX > 150 && mouseX < 250 && mouseY > 360 && mouseY < 390) {
      clearInterval(countdownInterval);
      showStartScreen();
    }
  } else if (state === "win" || state === "lose") {
    if (mouseX > 150 && mouseX < 250 && mouseY > 360 && mouseY < 390) {
      showStartScreen();
    }
  }
}
