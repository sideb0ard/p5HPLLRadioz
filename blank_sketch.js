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
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
