await Canvas(1280, 720);
world.gravity.y = 10;

let blocks = new Group();
while (blocks.length < 75){
  let _block = new blocks.Sprite(random(-canvas.hw, canvas.hw),-canvas.hh - 100 , 170, 40, 8, DYNAMIC);
  _block.textSize = "10";
  _block.text = "play is an act of self-obliteration";
  _block.rotationLock = true;
  _block.grabbable = true;
}

let borders = new Group();

	borders.physics = STATIC;
	borders.strokeWeight = 0;
	borders.color = 'white';
	new borders.Sprite(0, canvas.hh, canvas.w, 15);
	new borders.Sprite(-canvas.hw, 0, 15, canvas.h);
	new borders.Sprite(canvas.hw, 0, 15, canvas.h);


q5.update = function () {
	background('skyblue');
}