let cur_angle = 0;
let incr = 2 * Math.PI / 360;
let circ_radius = 200;
let circ_pos;
let circ_vel;

let last_target_x = circ_radius;
let last_target_y = 0;

let max_vectz = 100;

let vectz = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  circ_pos = createVector(0, 0);
  circ_pos = createVector(0.2, 0.5);
}

const square_width = 10;

function drawGrid() {
  let num_squares_wide = width / square_width;
  let num_squares_high = height / square_width;
  for (let y = 0; y < num_squares_high; y++) {
    line(0, y * square_width, width, y * square_width);
  }
  for (let x = 0; x < num_squares_wide; x++) {
    line(x * square_width, 0, x * square_width, height);
  }
}

function draw() {
  background("#00ff00");
  strokeWeight(1);
  drawGrid();
  translate(width / 2, height / 2);
  stroke("white");
  cur_angle = (cur_angle + incr) % (2 * Math.PI);
  if (vectz.length === 0 || frameCount % 13 == 0) {
    let target_x = circ_pos.x + circ_radius * cos(cur_angle);
    let target_y = circ_pos.y + circ_radius * sin(cur_angle);
    //circle(target_x, target_y, circ_radius);
    vectz.push([createVector(last_target_x, last_target_y), createVector(target_x, target_y)]);
    last_target_x = target_x;
    last_target_y = target_y;
  }
  for (let i = 0; i < vectz.length; i++) {
    VariablyThickLine(vectz[i][0], vectz[i][1], 10);
    if (frameCount % 13 < 6) {
      drawHatchedLine(vectz[i][0].x, vectz[i][0].y, vectz[i][1].x, vectz[i][1].y);
    }
    line(vectz[i][0].x, vectz[i][0].y, vectz[i][1].x, vectz[i][1].y);
    stroke("white");
    drawWobblyLine(vectz[i][0].x, vectz[i][0].y, vectz[i][1].x, vectz[i][1].y);
    stroke("black");
    DrunkenAntWalk(vectz[i][0], frameCount % 13, frameCount % 10);
  }
  if (vectz.length > max_vectz) {
    vectz = vectz.splice(vectz.length - 1, 10);
  }

  max_vectz++;
  if (max_vectz > 200) {
    max_vectz = 50;
  }

  circ_radius = (circ_radius + 20) % 300;

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
