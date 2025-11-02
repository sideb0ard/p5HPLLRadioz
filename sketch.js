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
  constructor(mass) {
    this.diameter = mass;
    this.squiggle_len = 3000;
    this.reset();
    this.old_position = this.position.copy();
    this.acceleration = createVector(0, 0);
    this.mass = this.diameter / 100;
  }

  reset() {
    this.position = createVector(random() * width, this.diameter / 2);
    this.velocity = createVector(random() * 10, 0);
    this.still_count = 0;
    //this.squiggle = generateSquiggle(this.diameter * 0.5, this.squiggle_len);
    this.squiggle = generateSquiggle(300, 2000);
    print("SQUIG:", this.squiggle);
  }

  checkEdges() {
    let bounce = -0.9;
    if (this.position.y + this.diameter * 0.5 > height) {
      this.velocity.y = this.velocity.y * bounce;
      this.position.y = height - this.diameter * 0.5;
    } else if (this.position.y - this.diameter * 0.5 < 0) {
      this.velocity.y = this.velocity.y * bounce;
      this.position.y = this.diameter * 0.5;
    }

    if (this.position.x + this.diameter * 0.5 > width) {
      this.velocity.x = this.velocity.x * bounce;
      this.position.x = width - this.diameter * 0.5;
    } else if (this.position.x - this.diameter * 0.5 < 0) {
      this.velocity.x = this.velocity.x * bounce;
      this.position.x = this.diameter * 0.5;
    }
  }

  contactEdge() {
    return (this.position.y > height - this.diameter * 0.5 - 1);
  }

  applyForce(force) {
    let f = p5.Vector.div(force, this.mass);
    this.acceleration.add(f);
  }

  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    if (this.position.equals(this.old_position)) {
      this.still_count++;
      if (this.still_count >= 10) {
        this.reset();
      }
    }
    this.old_position = this.position.copy();
    this.acceleration.mult(0);
    this.checkEdges();
  }

  draw() {
    let max_width = Math.min(width, height) / 2;
    //circle(this.position.x, this.position.y, this.diameter);
    //translate(this.position.x, this.position);
    //drawSquiggle(this.position, this.squiggle);
    generateAndDrawSquiggle(this.position, this.diameter * 0.5, 3000);
    //drawSquiggle(width / 2, height / 2, max_width, this.position.y);
    // drawSquiggle(width / 2, height / 2, 500, 2040);
  }
}

let bouncerz = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  bouncerz.push(new Bouncer(200));
  bouncerz.push(new Bouncer(300));
  bouncerz.push(new Bouncer(100));
  bouncerz.push(new Bouncer(1000));
  bouncerz.push(new Bouncer(10));
}

let incr = 0.01;
let angle = 0;


function draw() {
  background("#ffffff");
  //background("#000000");
  let gravity = createVector(0, 1);

  angle = (angle + incr) % TWO_PI;
  // translate(width / 2, height / 2);
  // rotate(angle);

  strokeWeight(Math.floor(bouncerz[0].position.y / height * 50 + 1));
  //drawGrid();
  for (let i = 0; i < bouncerz.length; i++) {
    //fill(Math.floor(bouncerz[i].position.x / width * 255), Math.floor(bouncerz[i].position.y / height * 255), bouncerz[i].position.x / width * 255);
    //stroke(Math.floor(bouncerz[i].position.x / width * 255), Math.floor(bouncerz[i].position.y / height * 255), bouncerz[i].position.x / width * 255);
    if (bouncerz[i].contactEdge()) {
      let c = 0.1;
      let friction = bouncerz[i].velocity.copy();
      friction.mult(-1);
      friction.setMag(c);
      bouncerz[i].applyForce(friction);
    }
    //    for (let j = 0; j < bouncerz.length; j++) {
    //      if (i != j) {
    //        // VariablyThickLine(createVector(width / 2, 0), bouncerz[j].position, Math.floor(bouncerz[i].position.y / height * 500));
    //        VariablyThickLine(bouncerz[i].position, bouncerz[j].position, Math.floor(bouncerz[i].position.y / height * 500));
    //        drawHatchedLine(bouncerz[i].position.x, bouncerz[i].position.y, bouncerz[j].position.x, bouncerz[j].position.y);
    //        if (bouncerz[i].position.dist(bouncerz[j].position) <
    //          (bouncerz[i].diameter * 0.5 + bouncerz[j].diameter * 0.5)) {
    //          print("COLLIIOSN!!");
    //        }
    //      }
    //    }
    bouncerz[i].applyForce(gravity);
    bouncerz[i].update();
    bouncerz[i].draw();
    // drawSquiggle(bouncerz[i].position.x, bouncerz[i].position.y, 200, 1300);
  }
  //print(Math.floor(bouncerz[0].position.x / width * 255));
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
