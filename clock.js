let hour = 7;
let minute = 0;

let number = 0;
let x = 300;
let y = 300;
let timer = 0;
let size = 100;

function setup(){
	createCanvas(600,600);
}
function draw(){
background(0);
	if(timer > 0){
		timer = timer-1;
		noStroke();
		fill(255,0,0);
		textSize(size);
		
		if(minute < 9){
			text("0" + hour + ":0" + minute,
			x + random(-3,3),
			y + random(-3,3));
		}
		else{
			text("0" + hour + ":" + minute,
			x + random(-3,3),
			y + random(-3,3));
		}

	}
}

function mousePressed(){
	number = number+1;
	x = random(50,550);
	y = random(50,550);
	size = random(30,100);

timer = 20;
	
	minute = minute + 5;
	if(minute >= 60){
		minute = 0;
		hour = hour + 1;
	}
	if(hour >= 9){
	hour = 7;
	minute = 0;
}
}
