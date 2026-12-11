let faceX = 200;
let faceY = 200;
let faceR = 120;

let eyeGap = 75;
let eyeY = -20;

let moveX = 0;
let moveY = 0;
let emotion = 0;

let faceColor;

function setup() {
  createCanvas(400, 400);
  faceColor = color(170);
}

function draw() {
  background(240);

  let d = dist(mouseX, mouseY, faceX, faceY);
  let targetEmotion = 0;

  if (mouseIsPressed) {
    targetEmotion = constrain(map(d, 0, 180, 0, 1), 0, 1);

    faceColor = color(
      random(80, 255),
      random(80, 255),
      random(80, 255)
    );
  }

  // smooth change
  emotion += (targetEmotion - emotion) * 0.08;


  // color
  let gray = color(170);
  let currentColor = lerpColor(gray, faceColor, emotion);


  // face
  noStroke();
  fill(currentColor);
  ellipse(faceX, faceY, faceR * 2);


  // eye size
  let eyeR = map(emotion, 0, 1, 10, 32);


  // direction
  let dx = mouseX - faceX;
  let dy = mouseY - faceY;

  if (d > 0) {
    dx = dx / d;
    dy = dy / d;
  }


  // eye movement
  let maxMove =
    faceR - eyeR - dist(0, 0, eyeGap / 2, eyeY);

  let targetX = dx * maxMove * emotion;
  let targetY = dy * maxMove * emotion;

  moveX += (targetX - moveX) * 0.15;
  moveY += (targetY - moveY) * 0.15;


  // eyes
  fill(0);

  circle(
    faceX - eyeGap / 2 + moveX,
    faceY + eyeY + moveY,
    eyeR * 2
  );

  circle(
    faceX + eyeGap / 2 + moveX,
    faceY + eyeY + moveY,
    eyeR * 2
  );


  // mouth
  noFill();
  stroke(0);
  strokeWeight(6);

  arc(
    faceX,
    faceY + 42,
    75,
    map(emotion, 0, 1, 1, 55),
    0,
    PI
  );
}
