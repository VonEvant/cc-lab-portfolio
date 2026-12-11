let days = [
  1,1,1,1,1,1,1,1,1,1,
  2,2,2,2,2,2,2,2,2,2,
  3,3,3,3,3,3,3,3,3,3,
  4,4,4,4,4,4,4,4,4,4,
  5,5,5,5,5,5,5,5,5,5,
  6,6,6,6,6,6,6,6,6,6,
  7,7,7,7,7,7,7,7,7,7
];

// Music types
// 0 Fast
// 1 Calm
// 2 Quiet
// 3 Happy
// 4 New
// 5 Familiar
// 6 Street
let types = [
  0,0,0,0,0,0,0,0,0,0,
  1,1,1,1,1,1,1,1,1,1,
  2,2,2,2,2,2,2,2,2,2,
  3,3,3,3,3,3,3,3,3,3,
  4,4,4,4,4,4,4,4,4,4,
  5,5,5,5,5,5,5,5,5,5,
  6,6,6,6,6,6,6,6,6,6
];

// Music size: 1 to 5
let sizes = [
  4,5,3,5,4,3,5,4,3,5,
  2,3,2,3,1,2,3,2,1,2,
  1,1,1,2,1,1,1,1,2,1,
  3,5,4,3,5,4,3,5,4,3,
  2,4,3,5,2,4,5,3,4,2,
  2,2,3,2,1,2,3,2,1,2,
  3,4,2,3,5,2,4,3,2,4
];

// Positions of seven groups
let posX = [300,460,500,390,210,100,140];
let posY = [90,170,350,490,490,350,170];

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(0);
  noFill();

  for (let i = 0; i < days.length; i++) {

    let d = days[i] - 1;

    let x = posX[d] + sin(i * 2) * 12;
    let y = posY[d] + cos(i * 2) * 12;

    let size = 15 + sizes[i] * 7;

    // Slow breathing
    size = size + sin(frameCount * 0.02 + i * 0.3) * 4;

    strokeWeight(1.5);

    if (types[i] == 0) {
      // moving triangles
      stroke(165, 125, 255);
      noFill();

      let move = sin(frameCount * 0.2 + i) * 8;

      triangle(
        x + move, y - size / 3,
        x - size / 3 + move, y + size / 3,
        x + size / 3 + move, y + size / 3
      );
    }

    else if (types[i] == 1) {
      // large circles
      stroke(100, 180, 255, 120);
      noFill();
      circle(x, y, size * 1.6);
    }

    else if (types[i] == 2) {
      // small filled dots
      fill(140, 145, 175);
      noStroke();
      circle(x, y, size * 0.45);
      noFill();
    }

    else if (types[i] == 3) {
      //  breathing circles
      stroke(255, 135, 200);
      noFill();

      let wave = sin(frameCount * 0.04 + i) * 12;

      circle(x, y, size * 1.5 + wave);
    }

    else if (types[i] == 4) {
      // changing colors
      stroke(
        160 + sin(frameCount * 0.02) * 60,
        110,
        220
      );
      noFill();
      circle(x, y, size);
    }

    else if (types[i] == 5) {
      // faint ripples
      stroke(230, 230, 255, 65);
      noFill();
      circle(x, y, size * 1.5);
      circle(x, y, size * 0.8);
    }

    else if (types[i] == 6) {
      // dangeriuos triangles
      stroke(255, 105, 135);
      noFill();

      triangle(
        x, y - size / 2,
        x - size / 2, y + size / 2,
        x + size / 2, y + size / 2
      );
    }
  }
}

/*For this assignment, I tracked my music
listening experiences over seven days
from last Thursday until today, I included
different types of music and how I felt
about what I heard.

Each group of shapes represents one day.
The shapes slowly expand and shrink and
create a breathing effect. I included
fast-paced music, calm and relaxing music,
a day when I barely listened to anything,
cheerful music, unfamiliar songs I had
never heard before, songs I had listened
to repeatedly, and unpleasant street music
I encountered while walking.

During my design process, I watched
tutorials and looked at examples on our
course session. I created two arrays to
control the X and Y coordinates of the
seven groups. I also experimented with
cos() this time to control the position. 

This was probably my most challenging
coding assignment so far. I learned more
about my listening habits and how data
can become a visual experience. But
controlling exact positions and animations
was especially difficult to me, so I
might do more practice next time.

Also, I learned how to format text in the editor 
by "/*"instead of keeping everything on one long line.
*/