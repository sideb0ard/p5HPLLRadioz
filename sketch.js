const square_width = 33;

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


class Bouncer {
  constructor() {
    this.diameter = 200;
    this.position = createVector(width / 2, this.diameter / 2);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = 10;
  }

  checkEdges() {
    let bounce = -0.9;
    if (this.position.y + this.diameter * 0.5 > height ||
      this.position.y - this.diameter * 0.5 < 0) {
      this.velocity.y = this.velocity.y * bounce;
    }
    if (this.position.x + this.diameter * 0.5 > width ||
      this.position.x - this.diameter * 0.5 < 0) {
      this.velocity.x = this.velocity.x * bounce;
    }
  }

  contactEdge() {
    return (this.position.y > height - this.diameter * 0.5 - 1);
  }

  applyForce(force) {
    let f = p5.Vector.div(force, this.mass);
    // force.copy();
    // f.div(this.mass);
    this.acceleration.add(f);
  }

  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
    this.checkEdges();
  }

  draw() {
    circle(this.position.x, this.position.y, this.diameter);
  }
}

let bouncerz = [];
let bouncer;

function setup() {
  createCanvas(windowWidth, windowHeight);
  bouncerz.push(new Bouncer());
  bouncer = new Bouncer();
}


function draw() {
  background("#fffff");
  strokeWeight(4);
  drawGrid();
  let gravity = createVector(0, 1);
  bouncer.applyForce(gravity);
  if (mouseIsPressed) {
    let wind = createVector(1, 0);
    bouncer.applyForce(wind);
  }
  if (bouncer.contactEdge()) {
    let c = 0.1;
    let friction = bouncer.velocity.copy();
    friction.mult(-1);
    friction.setMag(c);
    bouncer.applyForce(friction);
  }
  bouncer.update();
  bouncer.draw();
  // for (let i = 0; i < bouncerz.length; i++) {
  //   bouncerz[i].applyForce(gravity);
  //   bouncerz[i].applyForce(wind);
  //   bouncerz[i].update();
  //   bouncerz[i].draw();

  // }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
