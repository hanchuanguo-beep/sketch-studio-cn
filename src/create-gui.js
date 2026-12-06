const swatches = ['#FF2600', '#86D594', '#004D30', '#336DFF', '#F5CBFF'];

export function createGui(gui, sketch) {
	const appearance = gui.getTab('appearance');
	if (!appearance) return;

	const circle = appearance.addPanel('Circle', true);
	circle.addColorBoxes('colorBoxesCircle', 'Circle color', [...swatches], 0, (_, color) => {
		sketch.circleColor = color;
	});
	circle.addSlider('sliderCircleDiameter', 'Circle size', 0, 1, sketch.circleDiameter, 0.001, (_, size) => {
		sketch.circleDiameter = size;
	});

	const pattern = appearance.addPanel('Background pattern', true);
	pattern.addColorBoxes('colorBoxesBg', 'Background color', [...swatches], 3, (_, color) => {
		sketch.bgColor = color;
	});
	pattern.addSlider('sliderNBg', 'Number of ellipses', 1, 10, sketch.nBgElements, 1, (_, count) => {
		sketch.nBgElements = count;
	});
}
