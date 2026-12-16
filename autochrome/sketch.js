let currentScreen = -3;

let showColor = false;

let colorOpacity = 0;
let introOpacity = 0;
let homeOpacity = 0;

let christinaCU;
let christinaCUBW;
let averyBeach;
let girls;
let girlsBW;
let averyMason;
let garden;
let gardenBW;
let averyGarden;

let imgX;
let imgY;


function preload() {

  christinaCU = loadImage("data/christina_close.jpg");

  christinaCUBW = loadImage("data/christina_close_bw.png");
  
  averyBeach = loadImage("data/averyBeach.png");
  
  girls = loadImage("data/girls.jpg");
  
  averyMason = loadImage("data/averyMason.png");

  
  girlsBW = loadImage("data/girlsBW.png");
  
  garden = loadImage("data/garden.png");
  
  gardenBW = loadImage("data/gardenBW.png");
  
  averyGarden = loadImage("data/averygarden2.jpeg");
    
}

function setup() {
  createCanvas (1200, 800);
    textFont("Georgia");
    noStroke();
    frameRate(60);
    pixelDensity(1);

    christinaCU.resize(0, 540);
    christinaCUBW.resize(0, 540);
    averyBeach.resize(0, 540);
    girls.resize(0, 620);
    averyMason.resize(0, 540);
    girlsBW.resize(0, 620);
    garden.resize(0, 540);
    gardenBW.resize(0, 540);
    averyGarden.resize(0, 540);
   
    imgX = (width - christinaCU.width) / 2;
    imgY = (height - christinaCU.height) / 2;
    
    console.log("setup complete");
    
}

function draw() {
    background("#F5EFE3");

// intro

if (currentScreen == -3) {
  
  introOpacity = lerp(introOpacity, 255, 0.045);
  
  fill (72, 40, 8, introOpacity);
  textAlign(CENTER,CENTER);
  textSize(26);
  
  text("When I think of history,", 600, 330); 
 
text("I usually imagine a world in black and white.", 600, 370); 
  
  text("But the world has always been in color.", 600, 450);
 
  textSize(16);
  text("Continue →", 600, 765);
  
  textSize(14);
  text("Skip introduction", 1080, 765);
}

if (currentScreen == -2) {
  
  introOpacity  = lerp(introOpacity, 255, 0.046);
  
  fill (72, 40, 8, introOpacity);
  textAlign(CENTER,CENTER);
  textSize(26);
  
  text("In 1907, the Autochrome became the first", 600, 310); 
 
text("commercially successful form of color photography.", 600, 350); 
  
  text("These photos were originally taken in color", 600, 430);
  text("and were not colorized afterward.", 600, 470);
 
  textSize(16);
  text("Continue →", 600, 765);
  
  textSize(14);
  text("Skip introduction", 1080, 765);
}
  if (currentScreen == -1) {
  
  introOpacity  = lerp(introOpacity, 255, 0.046);
  
  fill (72, 40, 8, introOpacity);
  textAlign(CENTER,CENTER);
  textSize(26);
  
  text("What fascinates me about it is", 600, 240); 
 
text("how strangely familiar these photos feel.", 600, 280); 
  
  text("These were real people,", 600, 360);
  text ("who had a favorite food, got tired in the mornings,", 600, 400); 
  text ("and loved someone.", 600, 440);
  
  textSize(30);
  text("One day, we'll be history too.", 600, 560);
 
 
  textSize(16);
  text("Continue →", 600, 765);
  
  textSize(14);
  text("Skip introduction", 1080, 765);
}

  if (currentScreen == 0) {
    
    introOpacity  = lerp(introOpacity, 255, 0.035);

    tint(255, introOpacity);
    image(christinaCUBW, imgX, imgY);
    noTint();
    
    if (showColor == true) {
      colorOpacity = lerp(colorOpacity, 255, 0.012);
    } else {
      colorOpacity = lerp(colorOpacity, 0, 0.012);
    }

    tint (255, colorOpacity * (introOpacity / 255.0));
    image(christinaCU, imgX, imgY);
    noTint();


    fill(72, 40, 8, introOpacity);
    textSize(18);
    textAlign(CENTER, CENTER);

    if (showColor == false) {
      text("Reveal original color", 600, 720);
    } else {
      text("Return to black and white", 600, 720);
    }

    if (showColor == true) {
      text("Continue →", 600, 765);
    }
  }

  if (currentScreen == 1) {
   
    imageMode(CENTER);
    
    image(christinaCU, 315, 370, 
    christinaCU.width * (360.0 / christinaCU.height), 360);
    
    image(averyBeach, 885, 370,
    averyBeach.width * (360.0 / averyBeach.height), 360);
    
    imageMode(CORNER);
    
    fill("#482808");
    textSize(30);
    textAlign(CENTER, CENTER);

    text("112 summers later.", 600, 100);
    
    textSize(18);
    
    text("Christina Bevan", 315, 585);
    text("A photo of myself", 885, 585);
    
    textSize(15);
    
    text("August 1913 | Age 16", 315, 615);
    text("July 2025 | Age 17", 885, 615);
    
    //continue
    
    textSize(16);
    
    text("Continue →", 600, 765);
  }
  
  if (currentScreen == 2) {
    
    let girlsX = (width - girls.width) / 2;
    let girlsY = (height - girls.height) / 2 - 30;

    image(girlsBW, girlsX, girlsY);

    if (showColor == true) {
      colorOpacity = lerp(colorOpacity, 255, 0.012);
    } else {
      colorOpacity = lerp(colorOpacity, 0, 0.012);
    }

    tint (255, colorOpacity);
    image(girls, girlsX, girlsY);
    noTint();


    fill("#482808");
    textSize(18);
    textAlign(CENTER, CENTER);

    if (showColor == false) {
      text("Reveal original color", 600, 725);
    } else {
      text("Return to black and white", 600, 725);
    }

    if (showColor == true) {
      text("Continue →", 600, 765);
    }
  }
  
  if (currentScreen == 3) {
    imageMode(CENTER);
    
    image(girls, 350, 390, 
    girls.width * (480.0 / girls.height), 480);
    
    image(averyMason, 830, 390,
    averyMason.width * (480.0 / averyMason.height), 480);
    
    imageMode(CORNER);
    
    fill("#482808");
    textSize(30);
    textAlign(CENTER, CENTER);

 text("A century later...", 600, 80);
 
    textSize(18);
    
    text("Janet and Iris Laing", 350, 665);
    text("My brother and I", 830, 665);
    
    textSize(15);
    
    text("1908", 350, 695);
    text("2012", 830, 695);
    
    //continue
    
    textSize(16);
    
    text("Continue →", 600, 765);
  }

if (currentScreen == 4) {
    
    let gardenX = (width - garden.width) / 2;
    let gardenY = (height - garden.height) / 2 - 30;

    image(gardenBW, gardenX, gardenY);

    if (showColor == true) {
      colorOpacity = lerp(colorOpacity, 255, 0.03);
    } else {
      colorOpacity = lerp(colorOpacity, 0, 0.03);
    }

    tint (255, colorOpacity);
    image(garden, gardenX, gardenY);
    noTint();


    fill("#482808");
    textSize(18);
    textAlign(CENTER, CENTER);

    if (showColor == false) {
      text("Reveal original color", 600, 725);
    } else {
      text("Return to black and white", 600, 725);
    }

    if (showColor == true) {
      text("Continue →", 600, 765);
    }
  }
  
  if (currentScreen == 5) {
    imageMode(CENTER);
    
    image(garden, 350, 390, 
    garden.width * (480.0 / garden.height), 480);
    
    image(averyGarden, 830, 390,
    averyGarden.width * (480.0 / averyGarden.height), 480);
    
    imageMode(CORNER);
    
    fill("#482808");
    textSize(30);
    textAlign(CENTER, CENTER);

 text("I never knew her, but she feels familiar.", 600, 80);
 
    textSize(18);
    
    text("Unknown woman", 350, 665);
    text("A photo of myself", 830, 665);
    
    textSize(15);
    
    text("c. 1919", 350, 695);
    text("2025", 830, 695);
    
    //continue
    
    textSize(16);
    
    text("Continue →", 600, 745);
  }
  
   if (currentScreen == 6) {
    
    fill("#482808");
    textSize(30);
    textAlign(CENTER, CENTER);

 text("I wonder if we would've been friends.", 600, 400);
 
 homeOpacity = lerp(homeOpacity, 255, 0.003);
 
noFill();
stroke (72, 40, 8, homeOpacity);
strokeWeight(1.5);

//roof
triangle(1108, 40, 1120, 28, 1132, 40);

//house
rect(1111, 40, 18, 16);

//door
rect(1117, 46, 6, 10);

noStroke();

   }
}

function mousePressed() {
  
  if (currentScreen < 0) { 
    
  if (mouseX > 980 && mouseX < 1200 &&
  mouseY > 735 && mouseY < 800) {
    
    currentScreen = 0;
    showColor = false;
    colorOpacity = 0;
    
    console.log("Introduction skipped");
    
    introOpacity = 0;
    
  } else if (mouseX > 500 && mouseX < 710 &&
  mouseY > 745 && mouseY < 785) {
    
    currentScreen = currentScreen + 1;
    introOpacity = 0;
  } 
  
  return;
  
  }
  
  if ((currentScreen == 0 || currentScreen == 2 || currentScreen == 4) &&
    mouseX > 500 && mouseX < 710 &&
    mouseY > 700 && mouseY < 740) {

    showColor = !showColor;
  }

  if (currentScreen == 0 && showColor == true &&
    mouseX > 500 && mouseX < 710 &&
    mouseY > 745 && mouseY < 785) {

    currentScreen = 1;
  }
  
  else if (currentScreen == 1 &&
  mouseX > 500 && mouseX < 710 && 
  mouseY > 745 && mouseY < 785) {
    
    currentScreen = 2;
    showColor = false;
    colorOpacity = 0;
  }
  
    else if (currentScreen == 2 && showColor == true &&
  mouseX > 500 && mouseX < 710 && 
  mouseY > 745 && mouseY < 785) {
    
    currentScreen = 3;
}

    else if (currentScreen == 3 && 
  mouseX > 500 && mouseX < 710 && 
  mouseY > 745 && mouseY < 785) {
    
    currentScreen = 4;
    showColor = false;
    colorOpacity = 0;
}

    else if (currentScreen == 4 && showColor == true &&
  mouseX > 500 && mouseX < 710 && 
  mouseY > 745 && mouseY < 785) {
    
    currentScreen = 5;
}

 else if (currentScreen == 5 &&
  mouseX > 500 && mouseX < 710 && 
  mouseY > 725 && mouseY < 765) {
    
    currentScreen = 6;
  }
  
 else if (currentScreen == 6 && 
 mouseX > 1080 && mouseX < 1160  &&
 mouseY > 10 && mouseY < 85) {
   
   currentScreen = -3;
   introOpacity = 0;
   colorOpacity = 0; 
   homeOpacity = 0;
   showColor = false;
  
}
}