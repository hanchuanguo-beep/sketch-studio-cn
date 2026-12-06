const defaults = { diameter: 0.5, columns: 5 };

function drawPattern(sketch) {
	const count = sketch.nBgElements;
	const cellWidth = sketch.width / count;
	const cellHeight = sketch.height / count;

	sketch.fill(sketch.bgColor);
	for (let column = 0; column < count; column++) {
		for (let row = 0; row < count; row++) {
			sketch.ellipse(
				(column + 0.5) * cellWidth,
				(row + 0.5) * cellHeight,
				cellWidth,
				cellHeight
			);
		}
	}
}

function drawMovingCircle(sketch) {
	const diameter = sketch.width * sketch.lerp(
		1 / sketch.nBgElements,
		1,
		sketch.circleDiameter
	);
	const travel = (sketch.height - diameter) / 2;
	const phase = sketch.catalyst.time * 0.1 * sketch.TAU;

	sketch.fill(sketch.circleColor);
	sketch.circle(
		sketch.width / 2,
		sketch.height / 2 + sketch.sin(phase) * travel,
		diameter
	);
}

export async function sketchSeed(sketch) {
	sketch.setup = async () => {
		sketch.circleDiameter = defaults.diameter;
		sketch.nBgElements = defaults.columns;
		sketch.circleColor = sketch.color(0);
		sketch.bgColor = sketch.color(0);
		sketch.noStroke();
		await sketch.shaderTemplate?.setup?.();
	};

	sketch.draw = () => {
		sketch.clear();
		if (sketch.shaderTemplate?.draw?.()) return;

		const { catalyst } = sketch;
		catalyst.attemptDrawBackdrop();
		drawPattern(sketch);
		drawMovingCircle(sketch);
		catalyst.attemptDrawOverlay();
	};
}
