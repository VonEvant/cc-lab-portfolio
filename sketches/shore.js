//Morse Zhang
//Partner: Congyu Zhao

//Description: On a Beach, there was a large expanse of sand dotted with many coconut trees.As the sun was about to set, its rays shone on the coconut trees, casting shadows across the grass.

//Reflections: My partner described a vivid seaside scene under the shade of a tree. I interpreted the scene as focusing on the edge where the beach meets the waves, and I chose to depict this area from a top plan view. I used triangles to construct the leaves and added two ellipses as coconuts. For the wave, I combined different sizes, colors, and transparencies of ellipses to represent sea foam and bubbles, as well as rhythmic movement. I also added two transparent beams of light in the background to make the scene feel more vivid and atmospheric. The final image is more like my own visual language of the place.

let t = 0;
function setup() {
 createCanvas(400, 400);
}

function drawLight() {
  noStroke();
  fill(255, 215, 120, 90);
quad(40, 0, 110, 0, 180, 400, 80, 400);
  fill(255, 230, 160, 80);
quad(140, 0, 180, 0, 230, 400, 170, 400);
}

function draw() {
	background(255,250,205);
drawLight();
  

 //coconut
	push();

rotate(sin(t) * 0.02);

	fill(72,41,61);
	ellipse(350,70,70,70);
	fill(255,241,224);
	ellipse(340,70,40,40);
	fill(72,41,61);
	ellipse(310,100,90,90);
	fill(255,241,224);
	ellipse(305,90,60,60);
	pop();

 //tree trunk	
	fill(69,48,77);
 ellipse(195,200,40,70);
 ellipse(105,85,35,35);
 //tree	
	 push();
translate(100, 200);
rotate(sin(t) * 0.1);
translate(-100, -200);

	stroke(65,127,100);
	strokeWeight(4);
	fill(70, 150, 45);
  triangle(50, 31, 95, 75, 105, 55);
  triangle(105, 25, 95, 55, 115, 70);	
  triangle(195, -35, 210, 15, 220, -10);	
	fill(144, 200, 144);
	strokeWeight(2);
  triangle(95, 65, 40, 135, 115, 90);	
  triangle(105, 70, 115, 90, 155, 75);
	fill(190, 210, 185);
  triangle(105, 105, 125, 85, 130, 140);	
  triangle(190, -50, 150, 45, 200, 5);	

	stroke(124,188,103);
	strokeWeight(4);
	fill(70, 150, 45);
  triangle(220, 60, 160, 175, 215, 160);	
  triangle(155, 125, 155, 170, 180, 175);	
  triangle(80, 135, 190, 170, 190, 220);	
	fill(144, 200, 144);
	stroke(65,127,100);
	strokeWeight(2);
  triangle(180, 185, 140, 260, 200, 200);
  triangle(205, 145, 250, 245, 205, 200);	
  triangle(195, 175, 220, 205, 260, 140);	
  triangle(145, 195, 155, 205, 105, 225);	
	pop();
	
 //wave
	noStroke();
	fill(85,200,234);
  rect(-20,300,180,120);
	noStroke();
	fill(182,224,235);
  rect(115,330,400,200);
	noStroke();
    fill(87,195,234);
  rect(225,305,400,200);


 //bubble 

	let bubbleMove = sin(t * 2) * 6;

  push();

  translate(0,bubbleMove);
	stroke(41,180,209);
	strokeWeight(8);
	fill(218,232,251);
  ellipse(70,300,130,130);
	fill(102,199,244);
	stroke(62,91,163);
	strokeWeight(5);
  ellipse(125,330,80,80);
	fill(80,173,250);
  ellipse(160,295,30,30);
	
	stroke(26,113,141);
	strokeWeight(6);
  ellipse(240,315,50,50);
	
	stroke(62,91,163);
	strokeWeight(5);
  ellipse(225,355,85,85);
  ellipse(185,370,30,30);
	
  noStroke();
  let yMove = sin(t * 2) * 8;
	blendMode(MULTIPLY);
    fill(182, 224, 235, 150);
  ellipse(240, 360 + yMove, 50, 50);
	fill(87,195,234);
  ellipse(50,325+ yMove,60,60);
    fill(87,195,234);
  ellipse(330,220+ yMove,60,60);
    blendMode(BLEND);
	
	
	stroke(41,180,209);
	strokeWeight(8);
	fill(218,232,251);
  ellipse(360,320,180,180);

	
	fill(102,199,244);
	stroke(62,91,163);
	strokeWeight(5);
  ellipse(345,275,60,60);
	fill(87,195,234);
	stroke(62,91,163);
	strokeWeight(4);
  ellipse(365,295,40,40);
  
	
	stroke(0,182,221);
	strokeWeight(4);
	fill(255,255,255);
  ellipse(2,290,20,20);
  ellipse(170,325,30,30);
  ellipse(190,315,20,20);
  ellipse(265,325,30,30);
  ellipse(390,235,30,30);
	pop();
	t += 0.02;

	
}