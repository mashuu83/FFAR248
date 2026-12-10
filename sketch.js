await Canvas(1600, 900);
world.gravity.y = 15;

// Import the block information from the JSON file
let blockData = await loadJSON('blockText.json');

// Set the colors for BG and blocks
let skyColor = '#38CDFF';

// Original Colors (Set in JSON)
// Matthew - "#7FC7AF"
// Caleb - "#DAD8A7"
// Weini - "#FF9E9D"
// Sky - '#ABEDE4'

// Load the sounds 
let explosionSound = await loadSound('./assets/sounds/explosion.mp3');

let blocks = new Group();
for (let i = 0; i < blockData.blocks.length; i++) {
	//The 8 is for rounded corners
	let _block = new blocks.Sprite(random(-canvas.hw + 100, canvas.hw - 100),-canvas.hh - 100 , blockData.blocks[i].width, blockData.blocks[i].height, 8, DYNAMIC);
  	_block.textSize = "10";
	_block.text = blockData.blocks[i].shortText;
	_block.fill = blockData.blocks[i].fill;
  	_block.rotationLock = true;
  	_block.grabbable = true;
}

let lilSpriteEmojis = ['💖', '⭐️', '☘️', '🎈', '🎵', '👻', '👑'];

let calebSprites = [];
let calebApple = await loadImage('./assets/png/apple.png');
calebSprites.push(calebApple);
let calebBolt = await loadImage('./assets/png/bolt.png');
calebSprites.push(calebBolt);
let calebCoin = await loadImage('./assets/png/coin.png');
calebSprites.push(calebCoin);
let calebGem1 = await loadImage('./assets/png/gem1.png');
calebSprites.push(calebGem1);
let calebGem2 = await loadImage('./assets/png/gem2.png');
calebSprites.push(calebGem2);
let calebGem3 = await loadImage('./assets/png/gem3.png');
calebSprites.push(calebGem3);
let calebHeart = await loadImage('./assets/png/heart.png');
calebSprites.push(calebHeart);
let calebMusic = await loadImage('./assets/png/music.png');
calebSprites.push(calebMusic);
let calebPotion = await loadImage('./assets/png/potion.png');
calebSprites.push(calebPotion);
let calebStar = await loadImage('./assets/png/star.png');
calebSprites.push(calebStar);

let calebBG = await loadImage('./assets/png/background.png');

let skyText = "The Power of Play";

let borders = new Group();
	borders.physics = STATIC;
	borders.strokeWeight = 0;
	borders.color = 'white';
	new borders.Sprite(0, canvas.hh, canvas.w, 15);
	new borders.Sprite(0, -canvas.hh - 2000, canvas.w, 15);
	new borders.Sprite(-canvas.hw, 0, 15, canvas.h + 2000);
	new borders.Sprite(canvas.hw, 0, 15, canvas.h + 2000);

// Add some little sprites to add variety
let littleSprites = new Group();
for (let i=0; i <= 600; i++){
	let lilSprite = new littleSprites.Sprite(random(-canvas.hw + 100, canvas.hw - 100), -canvas.hh - 100, 20, 20);
	lilSprite.img = random(calebSprites);
	lilSprite.scale = random(.5,1);
}

q5.update = function () {
	background(calebBG);

	// Check if the mouse is over a block and display the longText for that block near the top of the canvas
	fill('black');
	textSize(20);
	textAlign(CENTER, TOP);
	text(skyText, 0, -canvas.hh + 10);

	for (let i = 0; i < blocks.length; i++) {
		let hoverBlock = world.getSpritesAt(mouse);
		if (hoverBlock.includes(blocks[i])) {
			skyText = blockData.blocks[i].longText;
		}
		// else skyText = "The Power of Play";
	}

	// Make the blocks explode when the right mouse button is clicked
	if (mouseIsPressed && mouseButton == 'right') {
		world.explodeAt(pointer, 200, 100);
		//Make sure the sound is not already playing
		if (!explosionSound.isPlaying()){
			explosionSound.play();
		}
	}	
}

