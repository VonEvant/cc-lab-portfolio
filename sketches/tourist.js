let head;
let body;
let leg;

let bg = [];//background
let number = 0;

let x = 300;
let y = 75;

let speedX = 0;
let speedY = 0;

let time = 0; //dancing frequency

async function setup() {
  createCanvas(600, 400);

  head = await loadImage("head.png");
  body = await loadImage("body.png");
  leg = await loadImage("leg.png");

  bg[0] = await loadImage("IMG_1435.jpg");
  bg[1] = await loadImage("IMG_1436.jpg");
  bg[2] = await loadImage("IMG_1437.jpg");
  bg[3] = await loadImage("IMG_1438.jpg");
  bg[4] = await loadImage("IMG_1439.jpg");
  bg[5] = await loadImage("IMG_1440.jpg");
  bg[6] = await loadImage("IMG_1441.jpg");
  bg[7] = await loadImage("IMG_1442.jpg");
  bg[8] = await loadImage("IMG_1443.jpg");
}

function draw() {

  if (mouseIsPressed) {
    number = int(random(9));//choose from 1-8
  }

  image(bg[number], 0, 0, 600, 400);//random background

	
  speedX = speedX + (mouseX - x) * 0.02;//inertia
  speedY = speedY + (mouseY - y) * 0.02;

  speedX = speedX * 0.9;// Slow down
  speedY = speedY * 0.9;

  x = x + speedX;
  y = y + speedY;

  time = time + 0.07;// Dancing speed

  dancingAlien(x, y);
}

function dancingAlien(x, y) {

  let move = sin(time);//repeat from -1 to 1 by 0.07

  // connected point(neck)
  push();//Save original state (for neck)
  translate(x, y);//between head and body
  rotate(move * 0.20);
	
  // legs
  push();//Save neck rotation for legs

  translate(-16, 88);
  rotate(-move * 0.50);// Opposite rotation
  image(leg, -128, -215, 300, 400);
  pop();//Restore neck rotation and remove leg rotation

	
  // Body
  image(body, -144, -127, 300, 400);

  pop();//Restore original state and remove neck rotation

  // Head
  image(head, x - 144, y - 127, 300, 400);
}