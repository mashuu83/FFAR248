await Canvas(1600, 900);
world.gravity.y = 10;

let blocks = new Group();
while (blocks.length < 75){
  let _block = new blocks.Sprite(random(-canvas.hw + 100, canvas.hw - 100),-canvas.hh - 100 , 170, 40, 8, DYNAMIC);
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
	new borders.Sprite(-canvas.hw, 0, 15, canvas.h + 2000);
	new borders.Sprite(canvas.hw, 0, 15, canvas.h + 2000);


q5.update = function () {
	background('skyblue');
}