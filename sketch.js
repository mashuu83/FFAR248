await Canvas(1600, 900);
world.gravity.y = 15;

// Import the block information from the JSON file
let blockData = await loadJSON('blockText.json');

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

let borders = new Group();

	borders.physics = STATIC;
	borders.strokeWeight = 0;
	borders.color = 'white';
	new borders.Sprite(0, canvas.hh, canvas.w, 15);
	new borders.Sprite(-canvas.hw, 0, 15, canvas.h + 2000);
	new borders.Sprite(canvas.hw, 0, 15, canvas.h + 2000);


q5.update = function () {
	background('skyblue');

	// Check if the mouse is over a block and display the longText for that block near the top of the canvas
	for (let i = 0; i < blocks.length; i++) {
		let hoverBlock = world.getSpritesAt(mouse);
		if (hoverBlock.includes(blocks[i])) {
			fill('black');
			textSize(20);
			textAlign(CENTER, TOP);
			text(blockData.blocks[i].longText, 0, -canvas.hh + 10);
		}
	}
}

// TODO - Make block size dynamic based on the length of the shortText. The longer the shortText, the larger the block should be.
// TODO - Make the longtext larger and add linebreaks if the text is too long to fit on one line.
// TODO - Add entries for Matthew Blocks
// TODO - Add sound effects when blocks collide with each other or the ground.
// TODO - get rid of extra space after the ' character in the text entries
// Refreshing