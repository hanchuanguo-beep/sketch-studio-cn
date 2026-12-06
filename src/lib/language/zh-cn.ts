import { getControlKeyName } from '../utils/data';

export const simplifiedChinese: Record<string, string> = {
	LANG_WRONG_FILE_TYPE_MSG: '<h1>文件类型不符</h1><p>请选择支持的文件类型。</p>',
	LANG_WIDTH: '宽度',
	LANG_VIDEO_READY_MSG: '<h1>视频已导出</h1><p>视频文件已下载。</p>',
	LANG_VIDEO: '视频',
	LANG_VID_DURATION: '视频时长',
	LANG_VID_CAPTURE: '视频录制',
	LANG_UNDO: '撤销',
	LANG_TOO_SMALL_IMG_ALERT: '<h1>图片太小</h1><p>当前图片为 {0} × {1} 像素，请选择至少 {2} × {3} 像素的图片。</p>',
	LANG_TOO_SMALL_IMG: '图片小于最小尺寸 {0} × {1} 像素。',
	LANG_TITLE_TEXT: '标题文字',
	LANG_FRAME_RATE: '帧率',
	LANG_TEXT: '文字',
	LANG_SUPPORT: '支持',
	LANG_SQUARE: '方形',
	LANG_SPEED: '速度',
	LANG_SHOW: '显示',
	LANG_SELECT: '选择',
	LANG_SCALE: '缩放',
	LANG_RESET: '重置',
	LANG_REDO: '重做',
	LANG_RANDOMIZE: '随机调整',
	LANG_PROFILEPIC: '头像',
	LANG_PORTRAIT: '竖屏',
	LANG_LIGHT_MODE: '浅色模式',
	LANG_LANDSCAPE: '横屏',
	LANG_IMAGE_POSITION: '图片位置',
	LANG_IMAGE: '图片',
	LANG_HIDE: '隐藏',
	LANG_HELPME_MSG:
		`<h1>快捷键</h1><div class="helpme"><ul>
		<li><span>随机调整已选参数</span> <span><code>R</code></span></li>
		<li><span>播放或暂停动画</span> <span><code>空格</code></span></li>
		<li><span>撤销</span> <span><code>${getControlKeyName()}</code> + <code>Z</code></span></li>
		<li><span>重做</span> <span><code>${getControlKeyName()}</code> + <code>Shift</code> + <code>Z</code></span></li>
		<li><span>切换全屏</span> <span><code>F</code></span></li>
		<li><span>切换侧栏位置</span> <span><code>B</code></span></li>
		<li><span>切换浅色和深色模式</span> <span><code>M</code></span></li>
		<li><span>打开帮助</span> <span><code>H</code></span></li>
		</ul></div>`,
	LANG_HELP: '帮助',
	LANG_HEIGHT: '高度',
	LANG_RESOLUTION: '分辨率',
	LANG_FGCOL: '前景颜色',
	LANG_EXPORT: '导出',
	LANG_DOWNLOAD_IMAGE: '下载 PNG',
	LANG_DOWNLOAD_SVG: '下载 SVG',
	LANG_LOAD_SVG: '载入 SVG',
	LANG_CLEAR_SVG: '清除 SVG',
	LANG_DARK_MODE: '深色模式',
	LANG_COPY_TO_CLIPBOARD: '复制图片',
	LANG_CONTACT_MSG: '联系支持与反馈',
	LANG_CHOOSE_FILE_NAME_MSG: '请选择文件名：',
	LANG_BUTTON: '按钮',
	LANG_BODY_TEXT: '正文',
	LANG_BGCOL: '背景颜色',
	LANG_APPEARANCE: '外观',
	Appearance: '外观',
	Export: '导出',
	Presets: '尺寸预设',
	Circle: '圆形',
	'Circle color': '圆形颜色',
	'Circle size': '圆形大小',
	'Background pattern': '背景图案',
	'Background color': '背景颜色',
	'Number of ellipses': '椭圆数量',
	'Backdrop & overlay': '背景与叠加素材',
	'Load backdrop': '载入背景',
	'Load overlay': '载入叠加素材',
	'Clear media': '清除素材',
	'Import SVG': '导入 SVG',
	'Export image': '导出图片',
	'Export SVG': '导出 SVG',
	Units: '尺寸单位',
	Resolution: '分辨率',
	'Resolution Unit': '分辨率单位',
	'Inches (in)': '英寸（in）',
	'Millimeters (mm)': '毫米（mm）',
	'Export video': '导出视频',
	'Video format': '视频格式',
	'Duration (s)': '时长（秒）',
	'MP4 (HQ)': 'MP4（高画质）',
	'WEBM (transparent)': 'WebM（透明背景）',
	'Frame sequence (PNG)': 'PNG 序列帧',
	'Start export': '开始导出',
	'Cancel exporting': '取消导出',
	'Cancel recording': '取消录制',
	'Recording:': '正在录制：',
	'Exporting:': '正在导出：',
	'Save & open settings': '保存与打开设置',
	'Save as...': '另存为…',
	'Save as JSON': '保存为 JSON',
	'Open...': '打开…',
	'Light mode': '浅色模式',
	'Dark mode': '深色模式',
	Close: '关闭',
	OK: '确定',
	'<h1>SVG import failed</h1><p>The selected file could not be imported. Check the console for details.</p>':
		'<h1>SVG 导入失败</h1><p>请确认文件是有效的 SVG。详细错误可在浏览器控制台查看。</p>',
	'<h1>SVG export unavailable</h1><p>SVG export currently supports only 2D sketches (P2D).</p>':
		'<h1>当前无法导出 SVG</h1><p>SVG 导出仅支持二维画布（P2D）。</p>',
	'<h1>SVG export failed</h1><p>The sketch could not be exported as SVG. Check the console for details.</p>':
		'<h1>SVG 导出失败</h1><p>详细错误可在浏览器控制台查看。</p>',
	'<h1>Save app settings</h1><p>Save all of your settings as a file. You can use these files to open your current settings later or share them with others.</p><p><strong>Filename</strong></p>':
		'<h1>保存设置</h1><p>将当前设置保存到文件，以便以后恢复或分享。</p><p><strong>文件名</strong></p>',
	'<h1>Frame sequence ready</h1><p>The frames have been downloaded as a ZIP file.</p>':
		'<h1>序列帧已导出</h1><p>图片已打包成 ZIP 文件下载。</p>',
	'<h1>Video export failed</h1><p>Check the browser console for details.</p>':
		'<h1>视频导出失败</h1><p>详细错误可在浏览器控制台查看。</p>',
};

const presetTerms: Record<string, string> = {
	'Full-HD': '全高清',
	'4K-Ultra-HD': '4K 超高清',
	'cover photo': '封面',
	'profile picture': '头像',
	'shorts/stories': '短视频／快拍',
	landscape: '横屏',
	portrait: '竖屏',
	square: '方形',
	post: '帖子',
	story: '快拍',
	image: '图片',
	header: '页眉',
	banner: '横幅',
	thumbnail: '缩略图',
};

export function translateResolutionPreset(label: string) {
	const match = /^(.*)(: \d+ x \d+)$/.exec(label);
	if (!match) return label;
	const title = Object.entries(presetTerms).reduce(
		(result, [term, translation]) => result.replace(term, translation),
		match[1]
	);
	return title + match[2].replace(': ', '：');
}
