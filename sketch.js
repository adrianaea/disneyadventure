let gameState = "start";
// ITEM
let hasFood = false;
// FIREWORKS
let fireworks = [];
let particles = [];
let fireworksAudio; 
let coasterAudio;
let snackImg;
let spaceGif;
let failAudio; 
let castleimg; 
let roarAudio; 
let blehAudio;
let img; 

// ==========================================
// SETUP
// ==========================================
async function setup() {
  createCanvas(600, 600);
  textAlign(CENTER, CENTER);
  
  img = await loadImage("disney.png");
  fireworksAudio = await loadSound("fireworks.m4a");
  coasterAudio = await loadSound("coaster.m4a");
  spaceGif = await loadImage("space.gif"); 
  snackImg = await loadImage("popcorn.webp"); 
  failAudio = await loadSound("fail.mp3");
  castleimg = await loadImage("disneycastle.webp");
  roarAudio = await loadSound("roar.wav");
  blehAudio = await loadSound("blehh.mp3");
}

// ==========================================
// MAIN GAME LOOP
// ==========================================
function draw() {
  if (gameState === "start") {
    startScreen();
  }
  if (gameState === "animal") {
    animalKingdom();
  }
  if (gameState === "magic") {
    magicKingdom();
  }
  if (gameState === "hunger") {
    hunger(); 
  }
  if (gameState === "activity") {
    activityChoice();
  }
  if (gameState === "space") {
    spaceMountain();
  }
  if (gameState === "fireworks") {
    fireworksShow();
  }
  if (gameState === "failure") {
    failureScreen();
  }
  if (gameState === "success") {
    successScreen();
  }
}

// ==========================================
// START
// ==========================================
function startScreen() {
  background(40, 80, 150);
  image(castleimg, 0, 0, width, height);
  
  fill(255);
  textSize(40);
  //text("DISNEY WORLD", width / 2, 70);
  text("Welcome To", width / 2, 70);
  image(img, 140, -40);

  fill(255);
  textSize(40);
  //text("DISNEY WORLD", width / 2, 70);

  textSize(24);
  noStroke(); 
  rect(155, 153, 290, 43, 50);
  fill(0);
  text("Choose your adventure!", width / 2, 175);

  fill(128, 13, 128, 230); 
  rect(200, 300, 200, 110, 10);
  fill(255, 230, 100);
  textSize(20);
  text("1 - Magic Kingdom", width / 2, 330);
  text("2 - Animal Kingdom", width / 2, 380);
}

// ==========================================
// ANIMAL KINGDOM
// ==========================================
function animalKingdom() {
  background(80, 150, 90);

  fill(255);
  textSize(36);
  text("ANIMAL KINGDOM", width / 2, 60);

  textSize(30);
  text("Oh no!\nThe park closes in 30 minutes!", width / 2, 155);

  textSize(20);
  text("What do you want to do?", width / 2, 280);

  fill(255, 230, 100);
  text("1 - Go to Magic Kingdom", width / 2, 330);
  text("2 - Go Home", width / 2, 375);
}

// ==========================================
// MAGIC KINGDOM
// ==========================================
function magicKingdom() {
  background(100, 150, 220);
  
  image(snackImg, -20, 0, 750, 700);

  fill(255);
  textSize(38);
  text("MAGIC KINGDOM", width / 2, 55);

  textSize(24);
  text("You're standing at the castle.", width / 2, 110);

  // ----------------------------------------
  // SNACK
  // ----------------------------------------
  if (hasFood === false) {
    rect(175, 140, 250, 40, 50);
    fill(0);
    textSize(22);
    text("You see a snack stand.", width / 2, 160);

    noStroke();
    fill(255, 0, 0, 220); 
    rect(150, 290, 300, 150, 10);
    fill(255, 330, 100);
    textSize(20);
    text("1 - Pick up a snack", width / 2, 315);
    text("2 - Continue without a snack", width / 2, 355);

  }

  // ----------------------------------------
  // IF SNACK HAS ALREADY BEEN COLLECTED
  // ----------------------------------------
  else {
    fill(0); 
    rect(140, 140, 325, 45, 50);
    fill(255, 230, 100);
    textSize(32);
    text("🍿 You have a snack!", width / 2, 165);

    noStroke();
    fill(255, 0, 0, 220); 
    rect(150, 290, 300, 150, 10);
    fill(255, 330, 100);
    textSize(20);
    text("1 - Continue to the attractions", width / 2, 320);
  }

  // ----------------------------------------
  // BACKTRACK
  // ----------------------------------------
  textSize(16);
  text("3 - Go Home", width / 2, 410);
}

// ==========================================
// GET SNACK FOR FIREWORKS
// ==========================================
function hunger() {
  background(50, 150, 150);

  fill(255);
  textSize(36);
  text("YOU ARE HUNGRY", width / 2, 60);
  fill(255);
  textSize(20);
  text("You need a snack before the fireworks start!", width / 2, 165);

  if (hasFood) {
    fill(255, 230, 100);
    textSize(40); 
    text("Inventory: 🍿 SNACK", width / 2, 115);

  } else {
    textSize(40);
    text("Inventory: Empty", width / 2, 115);
  }
 
  textSize(20);
  fill(255, 230, 100);
  text("1 - Go get a snack", width / 2, 315);
  text("2 - Go Home", width / 2, 355);
}

// ==========================================
// ACTIVITY CHOICE
// ==========================================
function activityChoice() {
  background(50, 50, 100);

  fill(255);
  textSize(36);
  text("ONE LAST ADVENTURE", width / 2, 60);

  textSize(20);

  if (hasFood) {
    fill(255, 230, 100);
    textSize(40);
    text("Inventory: 🍿 SNACK", width / 2, 115);

  } else {
    textSize(40);
    text("Inventory: Empty", width / 2, 115);
  }
  fill(255);
  textSize(20);
  text("What do you want to do?", width / 2, 165);

  fill(255, 230, 100);
  text("1 - Watch the fireworks", width / 2, 315);
  text("2 - Go on Space Mountain", width / 2, 355);

  fill(255);
  textSize(17);
  text("3 - Go back to the castle", width / 2, 415);
}

// ==========================================
// SPACE MOUNTAIN
// ==========================================
function spaceMountain() {
  background(25, 25, 55);
  fill(255);
  textSize(38);
  text("SPACE MOUNTAIN", width / 2, 65);

  // ----------------------------------------
  // FOOD + ROLLER COASTER = FAILURE
  // ----------------------------------------
  if (hasFood) {
    fill(255, 120, 120);
    textSize(23);
    text("Oh no!!!", width / 2, 135);

    textSize(19);
    text("You ate your snack and then", width / 2, 180);
    text("went on a very intense roller coaster.", width / 2, 210);

    textSize(28);
    text("🤢 YOU THREW UP!", width / 2, 365);

    fill(255);
    textSize(17);
    text("Press R to restart.", width / 2, 430);
  }

  // ----------------------------------------
  // NO FOOD + ROLLER COASTER = SUCCESS
  // ----------------------------------------
  else {
    fill(255, 230, 100);
    image(spaceGif, 100, 100);
    textSize(24);
    text("You had so much fun!", width / 2, 145);

    fill(255);
    textSize(20);
    text("Space Mountain was the perfect", width / 2, 190);
    text("last ride of the night.", width / 2, 220);

    fill(255, 230, 100);
    textSize(28);
    text("🎢 GREAT NIGHT!", width / 2, 380);

    fill(255);
    textSize(17);
    text("Press R to restart.", width / 2, 435);
  }
}

// ==========================================
// FIREWORKS
// ==========================================
function fireworksShow() {
  background(10, 10, 35);

  
  fill(255);
  textSize(36);
  text("FIREWORKS", width / 2, 45);

  textSize(18);
  text("The fireworks begin!", width / 2, 285);

  // ----------------------------------------
  // CREATE FIREWORKS
  // ----------------------------------------
  if (frameCount % 30 === 0) {
    let x = random(80, 520);
    let y = random(120, 350);

    fireworks.push({
      x: x,
      y: y,
      size: 0
    });
  }

  // ----------------------------------------
  // FIREWORK LOOP
  // ----------------------------------------
  for (let i = fireworks.length - 1; i >= 0; i--) {
    let firework = fireworks[i];
    firework.size += 5;

    noFill();
    stroke(255, 220, 80);
    strokeWeight(3);

    circle(
      firework.x,
      firework.y,
      firework.size
    );

    // CREATE PARTICLES
    if (
      firework.size > 40 &&
      firework.size < 50
    ) {
      for (let j = 0; j < 12; j++) {
        particles.push({
          x: firework.x,
          y: firework.y,

          vx: random(-3, 3),
          vy: random(-3, 3),

          life: 255
        });
      }
    }
    // REMOVE FIREWORK
    if (firework.size > 70) {
      fireworks.splice(i, 1);
    }
  }

  // ----------------------------------------
  // PARTICLE LOOP
  // ----------------------------------------
  for (let i = particles.length - 1; i >= 0; i--) {
    let particle = particles[i];
    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.life -= 4;

    stroke(255, 150, 50, particle.life);
    strokeWeight(4);

    point(
      particle.x,
      particle.y
    );
    if (particle.life <= 0) {
      particles.splice(i, 1);
    }
  }

  noStroke();
  fill(255, 230, 100);
  textSize(24);
  text("What a magical night!", width / 2, 330);

  fill(255);
  textSize(17);
  text("Press R to restart.", width / 2, 365);
}

// ==========================================
// FAILURE
// ==========================================
function failureScreen() {
  background(50);

  fill(255, 100, 100);
  textSize(40);
  text("GAME OVER", width / 2, 110);

  fill(255);
  textSize(21);
  text("You went home before the magic could begin.", width / 2, 175);

  textSize(18);
  text("Maybe next time!", width / 2, 220);

  textSize(18);
  text("Press R to restart.", width / 2, 300);
}

// ==========================================
// SUCCESS
// ==========================================
function successScreen() {
  background(255, 210, 80);

  fill(80, 50, 120);
  textSize(40);
  text("YOU WIN!", width / 2, 120);

  textSize(22);
  text("You had an amazing night at Disney World!", width / 2, 180);

  textSize(18);
  text("Press R to restart.", width / 2, 270);
}


function playAudio(sound) {
  userStartAudio();
  [fireworksAudio, coasterAudio, failAudio, roarAudio, blehAudio].forEach((audio) => {
    if (audio && audio.isPlaying()) {
      audio.stop();
    }
  });
  if (sound) {
    sound.play();
  } 
}

function stopAudio() {
  [fireworksAudio, coasterAudio, failAudio, roarAudio, blehAudio].forEach((audio) => {
    if (audio && audio.isPlaying()) {
      audio.stop();
    }
  });
}


// ==========================================
// KEYBOARD CONTROLS
// ==========================================
function keyPressed() {
  // ----------------------------------------
  // RESTART
  // ----------------------------------------
  if (key === "r" || key === "R") { 
    stopAudio(); 
    gameState = "start";
    hasFood = false;

    fireworks = [];
    particles = [];
    return; 
  }

  // ----------------------------------------
  // START
  // ----------------------------------------
  if (gameState === "start") {
    if (key === "1") {
      gameState = "magic";
    }
    if (key === "2") {
      playAudio(roarAudio); 
      gameState = "animal";
    }
  }

  // ----------------------------------------
  // ANIMAL KINGDOM
  // ----------------------------------------
  else if (gameState === "animal") {
    if (key === "1") {
      stopAudio();
      gameState = "magic";
    }
    if (key === "2") {
      playAudio(failAudio); 
      gameState = "failure";
    }
  }

  // ----------------------------------------
  // MAGIC KINGDOM
  // ----------------------------------------
  else if (gameState === "magic") {
    if (key === "1") {
      hasFood = true;
      gameState = "activity";
    }
    if (key === "2") {
      gameState = "activity";
    }
    if (key === "3") {
      playAudio(failAudio); 
      gameState = "failure";
    }
  }
  // ----------------------------------------
  // GET SNACK FOR FIREWORKS
  // ----------------------------------------
  else if (gameState === "hunger") {
    if (key === "1") {
      gameState = "magic"; 
    }
    if (key === "2") {
      playAudio(failAudio); 
      gameState = "failure"; 
    }
  }

  // ----------------------------------------
  // ACTIVITY CHOICE
  // ----------------------------------------
  else if (gameState === "activity") {
    // FIREWORKS
    if (key === "1") {
      if (hasFood) {
        fireworks = [];
        particles = [];

        playAudio(fireworksAudio); 
        gameState = "fireworks";
      } else {
        // No food yet, so return
        gameState = "hunger";
      }
    }

    // SPACE MOUNTAIN
    if (key === "2") {
      if (hasFood) {
        playAudio(blehAudio);
      } else {
        playAudio(coasterAudio);
      }
      gameState = "space";
    }

    // BACK TO MAGIC KINGDOM
    if (key === "3") {
      gameState = "magic";
    }
  }
}