import type { setupCallback, valueCallback } from '../../../types/controller';
import type { CatalystGUI } from '../../CatalystGUI';
import { Select } from './Select';
import { Lang } from '../../../language';
import { translateResolutionPreset } from '../../../language/zh-cn';
const english = new Lang();

/**
 * Specialised select for common resolutions.
 * @extends Select
 */
export class ResolutionSelect extends Select {
	/**
	 * Flag to control whether the change set should be updated.
	 * @type {boolean}
	 */
	_doUpdateChangeSet: boolean = false;
	constructor(
		gui: CatalystGUI,
		labelStr: string,
		resOptions: string[],
		defaultIndex: number,
		valueCallback?: valueCallback,
		setupCallback?: setupCallback
	) {
		super(
			gui,
			'resolutionSelect',
			labelStr,
			resOptions.map(preset =>
				(gui.lang.langKey === 'zh-cn' ? english : gui.lang).process(preset, true)
			),
			defaultIndex,
			(controller, value) => {
				if ((value as string).indexOf(' x ') >= 0) {
					const resolutionStr = (value as string).split(': ')[1];
					const wh = resolutionStr.split(' x ');
					const w = parseInt(wh[0]);
					const h = parseInt(wh[1]);
					gui.sketch.catalyst?.resizeCanvas(w, h);
				}
				if (valueCallback) valueCallback(controller, value);
			},
			setupCallback
		);
	}

	protected optionLabel(value: string) {
		if (this.gui.lang.langKey === 'zh-cn') return translateResolutionPreset(value);
		return value;
	}
}
