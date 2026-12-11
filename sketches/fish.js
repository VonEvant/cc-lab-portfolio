// A portfolio reconstruction of the Week 9 class exercise.
const school = [];
let net = {x: 300, y: 230};
let bend = 0;
let caught = 0;
const ink = ["#ed866d", "#6f9cde", "#c7b8f0", "#f5cf56", "#f096b6", "#7ccbc4"];

function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < ink.length; i++) {
    school.push({x: random(48,550), y: 74+i*49, speed: random(0.6,1.3), kind:i});
  }
  describe("Move the net and click a fish. The yellow fish dodges the net and the rainbow fish bends the water.");
}

function sketchInput(kind,x,y) {
  if (kind === "up") return;
  net = {x,y};
  if (kind !== "down") return;
  const fish = school.find(f => dist(f.x,f.y,x,y)<34);
  if (fish) {
    caught++;
    if (fish.kind===4) bend=150;
    fish.x = fish.x<width/2 ? width+25 : -25;
  }
}

function draw() {
  background(38,72,91);
  const ripple = bend > 0 ? 17 : 2.5;
  noFill(); stroke(98,147,158,125); strokeWeight(1);
  for (let y=22; y<400; y+=27) {
    beginShape();
    for (let x=0; x<=600; x+=8) vertex(x,y+sin(x*0.035+y+frameCount*0.04)*ripple);
    endShape();
  }
  bend=max(0,bend-1);
  for (const fish of school) {
    let speed=fish.speed;
    const distance=dist(net.x,net.y,fish.x,fish.y);
    if (fish.kind===3 && distance<86) speed=net.x<fish.x ? 3.2 : -3.2;
    fish.x+=speed;
    if (fish.x>width+32) fish.x=-28;
    if (fish.x< -32) fish.x=width+28;
    push(); translate(fish.x,fish.y+sin(frameCount*0.04+fish.kind)*2);
    if (speed<0) scale(-1,1);
    noStroke(); fill(ink[fish.kind]);
    triangle(-12,0,-30,-13,-30,13); ellipse(0,0,37,22);
    if (fish.kind===4) {
      for(let i=0;i<4;i++) { stroke(ink[i]); strokeWeight(3); line(-10+i*5,-6,-13+i*5,6); }
    }
    noStroke(); fill(24,37,46); circle(9,-2,3); pop();
  }
  stroke(237,230,207); strokeWeight(2); noFill(); circle(net.x,net.y,54);
  line(net.x+18,net.y+20,net.x+37,net.y+40);
  noStroke(); fill(242,234,212); textFont("monospace"); textSize(16);
  textAlign(LEFT,TOP); text("Catch  "+caught,16,14);
}
