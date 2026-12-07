import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const generated = join(root, 'reference', 'generated');
const out = join(root, 'src', 'assets', 'img');

const source = (name) => {
	const file = join(generated, `${name}.png`);
	if (!existsSync(file)) throw new Error(`no source ${name}`);
	return file;
};

const clearHaze = "format=rgba,lut=a='if(lt(val,24),0,val)'";

const padding = 6;

const alphaBox = (file) => {
	const { stderr } = spawnSync(
		'ffmpeg',
		['-hide_banner', '-i', file, '-vf', 'alphaextract,format=gray,bbox=min_val=24', '-f', 'null', '-'],
		{
			encoding: 'utf8',
		},
	);
	const match = [...stderr.matchAll(/x1:(\d+) x2:(\d+) y1:(\d+) y2:(\d+)/g)].pop();
	if (!match) throw new Error(`no alpha box in ${file}`);
	const [x1, x2, y1, y2] = match.slice(1).map(Number);
	const x = Math.max(0, x1 - padding);
	const y = Math.max(0, y1 - padding);
	return `crop=x=${x}:y=${y}:w='min(${x2 + padding + 1},iw)-${x}':h='min(${y2 + padding + 1},ih)-${y}'`;
};

const images = [
	['water', 'water', 1986],
	['mist-top', 'mist-top', 2048],
	['mist-bottom', 'mist-bottom', 2048],
	['lilies-pair', 'lilies-a', 1976, { crop: 'crop=2688:1073:0:79' }],
	['lilies-row', 'lilies-b', 1048, { crop: 'crop=2688:1115:0:37' }],
	['lilies-row-short', 'lilies-b', 854],
	['lotus', 'lotus', 1562],
	['lotus-wide', 'lotus', 1676],
	['koi-red', 'koi-red', 614, { trim: true }],
	['koi-left', 'koi-1', 357, { trim: true }],
	['koi-middle', 'koi-2', 374, { trim: true }],
	['koi-bottom', 'koi-3', 402, { trim: true }],
	['koi-popup-left', 'koi-4', 453, { trim: true }],
	['koi-popup-right', 'koi-5', 494, { trim: true }],
	['frog-front', 'frog-front', 353, { trim: true }],
	['frog-back', 'frog-back', 371, { trim: true }],
	['stomach', 'stomach', 150, { trim: true }],
	['heart', 'heart', 149, { trim: true }],
	['head', 'head', 123, { trim: true }],
	['kidneys', 'kidneys', 154, { trim: true }],
	['clipboard', 'clipboard', 464, { trim: true }],
	['brain', 'brain', 324, { trim: true }],
	['puzzle', 'puzzle', 224, { trim: true }],
	['shards', 'shards', 315, { trim: true }],
	['microscope', 'microscope', 295, { trim: true }],
	['brain-blue', 'brain-blue', 394, { trim: true }],
	['pills', 'pills', 298, { trim: true }],
	['intestine', 'intestine', 261, { trim: true }],
	['stomach-blue', 'stomach-blue', 310, { trim: true }],
	['pill-badge', 'pill-badge', 216, { trim: true }],
	['effect-nerve', 'effect-nerve', 188, { trim: true }],
	['effect-shards', 'effect-shards', 188, { trim: true }],
	['effect-mask', 'effect-mask', 188, { trim: true }],
	['effect-brain', 'effect-brain', 188, { trim: true }],
	['effect-lotus', 'effect-lotus', 188, { trim: true }],
	['effect-rings', 'effect-rings', 188, { trim: true }],
];

mkdirSync(out, { recursive: true });
const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.find((arg) => !arg.startsWith('--'));
for (const [name, from, width, options = {}] of images) {
	if (only && !name.startsWith(only)) continue;
	const target = join(out, `${name}.webp`);
	if (existsSync(target) && !only && !force) continue;
	const file = source(from);
	const filters = [options.trim && clearHaze, options.trim && alphaBox(file), options.crop, `scale=${width}:-1:flags=lanczos`].filter(
		Boolean,
	);
	execFileSync('ffmpeg', [
		'-y',
		'-loglevel',
		'error',
		'-i',
		file,
		'-vf',
		filters.join(','),
		'-c:v',
		'libwebp',
		'-quality',
		'82',
		'-pix_fmt',
		'yuva420p',
		target,
	]);
	console.log(name);
}
