let scene = 1;
let player;
let emotions = [];
let bullets = [];
let seeds = [];
let ammos = [];
let pressure = 0;
let score = 0;
let round = 1;
let ammo = 6;
let missedShots = 0;
let gameTime = 0;

function setup() {
  createCanvas(600, 400);
  resetGame();
}

function draw() {
  background(25, 25, 45);

  switch (scene) {
    case 1:
      startScreen();
      break;

    case 2:
      gameScreen();
      break;

    case 3:
      gameOver();
      break;

    case 4:
      winScreen();
      break;
  }
}

// RESET GAME
function resetGame() {
  player = new Player();

  emotions = [];
  bullets = [];
  seeds = [];
  ammos = [];

  pressure = 0;
  score = 0;
  round = 1;
  ammo = 6;
  missedShots = 0;
  gameTime = 0;
}

// SCENE 1 - BEGINNING
function startScreen() {
  drawStars();

  textAlign(CENTER);
  fill(255);
  textSize(31);
  text("BAD EMOTIONS", 300, 53);

  fill(255);
  textSize(14);
  text("I used to believe that working harder", 300, 107);
  text("could solve every problem.", 300, 126);
  text("But every challenge added more pressure.", 300, 153);
  text("I had to learn how to balance effort and rest.", 300, 172);

  fill(150, 255, 180);
  textSize(12);
  text("MOVE MOUSE = MOVE CHARACTER", 300, 205);
  text("CLICK = SHOOT", 300, 223);

  fill(255, 220, 120);
  text("YELLOW = +3 AMMO", 300, 248);

  fill(130, 255, 170);
  text("GREEN = -10% PRESSURE", 300, 266);

  fill(255);
  text("Clear 20 emotions and reach 0% pressure!", 300, 289);

  fill(90, 100, 170);
  rect(210, 310, 180, 45, 10);//rounded rectangle

  fill(255);
  textSize(19);
  text("START", 300, 339);
}

// SCENE 2 - MIDDLE
function gameScreen() {
  drawStars();

  gameTime = gameTime + 1;

  // Four rounds
  if (score >= 5) {
    round = 2;
  }

  if (score >= 10) {
    round = 3;
  }

  if (score >= 15) {
    round = 4;
  }

  // Enemy spawn speed
  let enemyTime = 90;

  if (round == 2) {
    enemyTime = 70;
  }

  if (round == 3) {
    enemyTime = 55;
  }

  if (round == 4) {
    enemyTime = 40;
  }

  // Spawn enemies
  if (gameTime % enemyTime == 0) {
    if (score < 20) {
      emotions.push(new Emotion());
    }
  }

  // Spawn green seeds
  if (gameTime % 150 == 0) {
    if (pressure > 0) {
      seeds.push(new Seed());
    }
  }

  // Spawn yellow ammo
  if (gameTime % 120 == 0) {
    if (ammo < 8) {
      ammos.push(new Ammo());
    }
  }

  // Player
  player.move();
  player.body();

  // Bullets
  for (let i = bullets.length - 1; i >= 0; i--) {
    bullets[i].move();
    bullets[i].body();

    if (bullets[i].y < 0) {
      bullets.splice(i, 1);

      missedShots = missedShots + 1;

      if (missedShots >= 3) {
        pressure = pressure + 5;
        missedShots = 0;
      }
    }
  }

  // Emotions
  for (let i = emotions.length - 1; i >= 0; i--) {
    emotions[i].move();
    emotions[i].body();

    // Check bullet collision
    for (let j = bullets.length - 1; j >= 0; j--) {
      if (dist(emotions[i].x, emotions[i].y,
        bullets[j].x, bullets[j].y) < 22) {

        emotions.splice(i, 1);
        bullets.splice(j, 1);

        score = score + 1;
        pressure = pressure + 5;
        break;
      }
    }

    // Enemy reaches bottom
    if (i < emotions.length) {
      if (emotions[i].y > 400) {
        emotions.splice(i, 1);
        pressure = pressure + 5;
      }
    }
  }

  // Green seeds
  for (let i = seeds.length - 1; i >= 0; i--) {
    seeds[i].move();
    seeds[i].body();

    if (dist(player.x, player.y,
      seeds[i].x, seeds[i].y) < 27) {

      pressure = pressure - 10;

      if (pressure < 0) {
        pressure = 0;
      }

      seeds.splice(i, 1);
    } else {
      if (seeds[i].y > 400) {
        seeds.splice(i, 1);
      }
    }
  }

  // Yellow ammo
  for (let i = ammos.length - 1; i >= 0; i--) {
    ammos[i].move();
    ammos[i].body();

    if (dist(player.x, player.y,
      ammos[i].x, ammos[i].y) < 27) {

      ammo = ammo + 3;

      if (ammo > 8) {
        ammo = 8;
      }

      ammos.splice(i, 1);
    } else {
      if (ammos[i].y > 400) {
        ammos.splice(i, 1);
      }
    }
  }

  // Stop remaining enemies after 20 hits
  if (score >= 20) {
    score = 20;
    emotions = [];
  }

  drawUI();
  drawStory();

  // Game over at 100%
  if (pressure >= 100) {
    scene = 3;
  }

  // Win condition
  if (score >= 20) {
    if (pressure == 0) {
      scene = 4;
    }
  }
}

// NARRATIVE
function drawStory() {
  textAlign(CENTER);
  textSize(12);
  fill(255);

  if (score < 5) {
    text("I thought I could solve everything.", 300, 73);
  } else if (score < 10) {
    text("Every success brought new expectations.", 300, 73);
  } else if (score < 15) {
    text("I kept going, even when I was exhausted.", 300, 73);
  } else if (score < 20) {
    text("I realized that my energy was not unlimited.", 300, 73);
  } else {
    fill(150, 255, 180);
    text("The challenges are over. Now I need to recover.", 300, 73);
  }

  if (ammo == 0) {
    fill(255, 220, 120);
    text("OUT OF AMMO! Collect yellow supplies!", 300, 97);
  }

  if (score >= 20) {
    if (pressure > 0) {
      fill(150, 255, 180);
      text("Collect green seeds to reach 0% pressure!", 300, 115);
    }
  }
}

// SCENE 3 - GAME OVER
function gameOver() {
  drawStars();

  textAlign(CENTER);

  fill(255, 110, 130);
  textSize(32);
  text("OVERWHELMED", 300, 90);

  fill(255);
  textSize(16);
  text("I tried to handle everything at once.", 300, 140);
  text("But I forgot to take care of myself.", 300, 165);

  fill(190);
  textSize(14);
  text("Pressure reached 100%.", 300, 210);
  text("Emotions cleared: " + score + "/20", 300, 232);

  fill(90, 100, 170);
  rect(200, 270, 200, 50, 10);

  fill(255);
  textSize(18);
  text("TRY AGAIN", 300, 302);
}

// SCENE 4 - ENDING
function winScreen() {
  background(35, 65, 75);
  drawStars();

  textAlign(CENTER);

  fill(150, 255, 190);
  textSize(32);
  text("A NEW BALANCE", 300, 80);

  fill(255);
  textSize(16);
  text("I finally learned something important.", 300, 132);
  text("Being strong does not mean never resting.", 300, 160);
  text("I can face challenges and care for myself.", 300, 188);

  fill(150, 255, 190);
  textSize(14);
  text("20 Emotions Cleared | Pressure 0%", 300, 235);

  fill(90, 150, 130);
  rect(200, 280, 200, 50, 10);

  fill(255);
  textSize(18);
  text("PLAY AGAIN", 300, 312);
}

// MOUSE INTERACTION
function mousePressed() {
  if (scene == 1) {
    if (mouseX > 210) {
      if (mouseX < 390) {
        if (mouseY > 310) {
          if (mouseY < 355) {
            resetGame();
            scene = 2;
          }
        }
      }
    }
  } else if (scene == 2) {
    if (ammo > 0) {
      bullets.push(new Bullet(player.x, player.y));
      ammo = ammo - 1;
    }
  } else if (scene == 3) {
    if (mouseX > 200) {
      if (mouseX < 400) {
        if (mouseY > 270) {
          if (mouseY < 320) {
            resetGame();
            scene = 2;
          }
        }
      }
    }
  } else if (scene == 4) {
    if (mouseX > 200) {
      if (mouseX < 400) {
        if (mouseY > 280) {
          if (mouseY < 330) {
            resetGame();
            scene = 2;
          }
        }
      }
    }
  }
}

// PLAYER CLASS
class Player {
  constructor() {//initial attrubute
    this.x = 300;
    this.y = 350;
  }

  move() {
    this.x = mouseX;

    if (this.x < 20) {
      this.x = 20;
    }

    if (this.x > 580) {
      this.x = 580;
    }
  }

  body() {
    noStroke();

    // Wings
    fill(160, 190, 255);
    ellipse(this.x - 22, this.y + 4, 13, 20);
    ellipse(this.x + 22, this.y + 4, 13, 20);

    // Body
    fill(115, 170, 255);
    ellipse(this.x, this.y, 35, 35);

    // Eyes
    fill(255);
    ellipse(this.x - 7, this.y - 3, 5, 5);
    ellipse(this.x + 7, this.y - 3, 5, 5);

    // Heart
    fill(255, 110, 160);
    ellipse(this.x, this.y + 8, 9, 9);
  }
}

// EMOTION CLASS
class Emotion {
  constructor() {
    this.x = random(25, 575);
    this.y = -20;
    this.speed = random(1, 2) + round * 0.4;
    this.size = 35;
  }

  move() {
    this.y = this.y + this.speed;
  }

  body() {
    noStroke();

    fill(180, 65, 100);
    ellipse(this.x, this.y, this.size, this.size);

    fill(255, 130, 150);
    ellipse(this.x - 8, this.y - 10, 12, 12);
    ellipse(this.x + 8, this.y - 10, 12, 12);

    fill(35);
    ellipse(this.x - 7, this.y, 5, 7);
    ellipse(this.x + 7, this.y, 5, 7);

    stroke(35);
    strokeWeight(2);
    line(this.x - 7, this.y + 11,
      this.x + 7, this.y + 11);
    noStroke();
  }
}

// BULLET CLASS
class Bullet {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  move() {
    this.y = this.y - 7;
  }

  body() {
    noStroke();
    fill(255, 230, 140);
    ellipse(this.x, this.y, 9, 16);
  }
}

// GREEN SEED CLASS
class Seed {
  constructor() {
    this.x = random(25, 575);
    this.y = -15;
  }

  move() {
    this.y = this.y + 2;
  }

  body() {
    noStroke();

    fill(90, 240, 145);
    ellipse(this.x, this.y, 20, 25);

    fill(185, 255, 200);
    ellipse(this.x - 3, this.y - 4, 7, 10);

    stroke(45, 140, 85);
    strokeWeight(2);
    line(this.x, this.y - 12,
      this.x + 6, this.y - 19);
    noStroke();
  }
}

// YELLOW AMMO CLASS
class Ammo {
  constructor() {
    this.x = random(25, 575);
    this.y = -15;
  }

  move() {
    this.y = this.y + 2;
  }

  body() {
    noStroke();

    fill(255, 210, 90);
    rect(this.x - 9, this.y - 13, 18, 26, 5);

    fill(255, 240, 150);
    rect(this.x - 4, this.y - 9, 6, 12, 2);

    fill(210, 145, 50);
    rect(this.x - 9, this.y + 5, 18, 8, 2);
  }
}

// INTERFACE
function drawUI() {
  noStroke();

  fill(25, 25, 45);
  rect(0, 0, 600, 52);

  textAlign(LEFT);
  fill(255);
  textSize(14);

  text("Score: " + score + "/20", 12, 19);
  text("Round: " + round + "/4", 12, 40);

  fill(255, 220, 120);
  text("Ammo: " + ammo + "/8", 130, 19);

  fill(255);
  text("Pressure: " + pressure + "%", 410, 19);

  // Pressure bar (100% = full)
  fill(65);
  rect(410, 28, 165, 12, 4);

  fill(255, 110, 130);
  rect(410, 28, pressure * 1.65, 12, 4);

  // Ammo indicator
  for (let i = 0; i < ammo; i++) {
    fill(255, 210, 90);
    rect(130 + i * 14, 29, 9, 12, 2);
  }

  textAlign(CENTER);
  fill(190);
  textSize(10);
  text("100% = GAME OVER", 330, 20);
}

// BACKGROUND
function drawStars() {
  noStroke();

  for (let x = 20; x < 600; x = x + 60) {
    for (let y = 20; y < 400; y = y + 60) {
      fill(75, 80, 115);
      ellipse(x, y, 3, 3);
    }
  }
}
