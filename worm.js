let time = 0;

function setup() {
  createCanvas(600, 600);
}

function draw() {
  time = time + 0.2;

	//background changing
  let red = 20 + sin(time * 0.3) * 15;
  let green = 20 + sin(time * 0.3 + 2) * 15;//different range
  let blue = 50 + sin(time * 0.3 + 4) * 20;//more bluish

  background(red, green, blue);

  strokeWeight(15);

  for (let y = 30; y < 600; y = y + 40) {
    for (let x = 0; x < 600; x = x + 20) {//dotted

      stroke(150 + x / 5, 150 + y / 5, 255);//color

		

      let movement;

      if (mouseIsPressed) {
        movement = sin(time * 45 + x * 0.02) * 20;//stagger up and down
      } 
	  else {
        movement = sin(time + x * 0.02) * 8;
      }

      line(
        x, y + movement, x + 8, y + movement //create line
      );

    }
  }
}

