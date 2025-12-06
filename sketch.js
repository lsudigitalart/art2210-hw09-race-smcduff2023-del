let rCar1; // Establish variables globally for the instances of the object.
let rCar2;
let rCar3;
let rCar4;
let rCar5;
let rCars = [];
let raceFinished = false;
let winnerName = "";

function setup() {
  createCanvas(400, 400);
  // Choose a random winner index (1-5) for this page load so a different car wins on refresh.
  let winnerIndex = floor(random(1, 6));

  // Base speeds are close to each other to feel like a realistic race (pixels per frame).
  // We'll give the randomly chosen winner a modest speed boost so it reliably finishes first.
  const baseMin = 1.8;
  const baseMax = 2.2;
  const boostMin = 0.25;
  const boostMax = 0.55;

  // Colors and y positions for visual spacing
  const colors = ["green", "blue", "red", "orange", "purple"];
  const yPos = [10, 60, 110, 160, 210];
  const shapes = ["square", "circle", "triangle", "rect", "ellipse"];

  // Create each car with a base speed, then boost the chosen winner slightly.
  for (let i = 0; i < 5; i++) {
    let s = random(baseMin, baseMax);
    if (i + 1 === winnerIndex) {
      s += random(boostMin, boostMax);
    } else {
      // small random variation so ties are unlikely
      s += random(-0.05, 0.05);
    }
    const car = new RaceCar(yPos[i], 25, s, colors[i], shapes[i]);
    if (i === 0) rCar1 = car;
    if (i === 1) rCar2 = car;
    if (i === 2) rCar3 = car;
    if (i === 3) rCar4 = car;
    if (i === 4) rCar5 = car;
    rCars.push(car);
  }
}

function draw() {
  background(40); // dark grey background
  // Display all cars
  for (let c of rCars) c.display();

  // If race isn't finished, move cars and check for a winner
  if (!raceFinished) {
    for (let c of rCars) {
      c.move();
      if (c.xPos + c.size >= width) {
        raceFinished = true;
        winnerName = c.color;
        break;
      }
    }
  }

  // If finished, show winner text
  if (raceFinished) {
    fill(255); // white text on dark background
    textSize(20);
    textAlign(CENTER, CENTER);
    text(`Winner: ${winnerName}`, width / 2, height - 20);
  }
}

function RaceCar(tempY, tempSize, tempSpeed, tempColor, tempShape) { // Define temporary variables for the object inputs.

  this.speed = tempSpeed; // Assign the temporary variables coming in to instanced this. variables.
  this.color = tempColor;
  this.size = tempSize;
  this.yPos = tempY;
  this.xPos = 10;
  this.shape = tempShape || "square";

  this.display = function() { // A method for displaying the race car in different shapes.
    noStroke();
    fill(this.color);
    switch (this.shape) {
      case "square":
        square(this.xPos, this.yPos, this.size);
        break;
      case "circle":
        ellipse(this.xPos + this.size / 2, this.yPos + this.size / 2, this.size, this.size);
        break;
      case "triangle":
        triangle(
          this.xPos, this.yPos + this.size,
          this.xPos + this.size / 2, this.yPos,
          this.xPos + this.size, this.yPos + this.size
        );
        break;
      case "rect":
        rect(this.xPos, this.yPos, this.size * 1.6, this.size);
        break;
      case "ellipse":
        ellipse(this.xPos + this.size / 2, this.yPos + this.size / 2, this.size * 1.4, this.size);
        break;
      default:
        square(this.xPos, this.yPos, this.size);
    }
  }

  this.move = function() {
    // Use linear motion (pixels per frame) for realistic racing behavior.
    this.xPos += this.speed;
  }

}
