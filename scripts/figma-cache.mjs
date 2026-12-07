import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const flags = process.argv.slice(2).filter((arg) => arg.startsWith('--'));
const args = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const FILE_KEY = args[0] ?? process.env.FIGMA_FILE ?? '';
const ROOT_ID = (args[1] ?? process.env.FIGMA_NODE ?? '').replace('-', ':');
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'reference', 'figma');
const REFRESH = flags.includes('--refresh');
const LAYER_DEPTH = 4;
const SCREEN_WIDTH = 2048;
const LAYER_SCALE = 2;
const BATCH = 60;
const MAX_CALLS = Number(flags.find((flag) => flag.startsWith('--calls='))?.split('=')[1] ?? 5);
const MAX_WAIT = 120;

const token = process.env.FIGMA_TOKEN;
let calls = 0;

class RateLimit extends Error {
	constructor(seconds) {
		super(`rate limit: Figma asks to wait ${Math.round(seconds / 3600)} h`);
	}
}

class OutOfCalls extends Error {
	constructor() {
		super(`used all ${MAX_CALLS} render calls allowed for this run (--calls=N to change)`);
	}
}

const api = async (path, { counted = true } = {}) => {
	if (!token) throw new Error('FIGMA_TOKEN is not set');
	if (!FILE_KEY) throw new Error('no file key: node scripts/figma-cache.mjs <file key> [node id]');
	if (counted && calls >= MAX_CALLS) throw new OutOfCalls();
	if (counted) calls++;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(`https://api.figma.com/v1/${path}`, { headers: { 'X-Figma-Token': token } });
		if (response.status === 429) {
			const wait = Number(response.headers.get('retry-after') ?? 30);
			if (wait > MAX_WAIT || attempt >= 4) throw new RateLimit(wait);
			console.log(`  rate limited, waiting ${wait}s`);
			await new Promise((resolve) => setTimeout(resolve, wait * 1000));
			continue;
		}
		if (!response.ok) throw new Error(`${path.split('?')[0]}: ${response.status} ${await response.text()}`);
		return response.json();
	}
};

const download = async (url, file) => {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${file}: ${response.status}`);
	const type = response.headers.get('content-type') ?? '';
	const extension = type.includes('jpeg') ? 'jpg' : type.includes('svg') ? 'svg' : type.includes('gif') ? 'gif' : 'png';
	const target = extname(file) ? file : `${file}.${extension}`;
	await writeFile(target, Buffer.from(await response.arrayBuffer()));
	return target;
};

const slug = (text) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '') || 'layer';

const idPart = (id) => id.replace(/[^0-9]+/g, '-');

const posix = (path) => path.replaceAll('\\', '/');

const inParallel = async (items, limit, task) => {
	const queue = [...items];
	await Promise.all(
		Array.from({ length: limit }, async () => {
			while (queue.length) await task(queue.shift());
		}),
	);
};

await mkdir(join(OUT, 'fills'), { recursive: true });
await mkdir(join(OUT, 'screens'), { recursive: true });
await mkdir(join(OUT, 'layers'), { recursive: true });

const filePath = join(OUT, 'file.json');
let file;
if (!REFRESH && existsSync(filePath)) {
	file = JSON.parse(await readFile(filePath, 'utf8'));
	console.log(`cached document "${file.name}", last modified ${file.lastModified} (--refresh to download again)`);
} else {
	console.log('downloading the document with vector geometry');
	file = await api(`files/${FILE_KEY}?geometry=paths`, { counted: false });
	await writeFile(filePath, JSON.stringify(file));
	console.log(`document "${file.name}", last modified ${file.lastModified}`);
}

const find = (node, id) => {
	if (node.id === id) return node;
	for (const child of node.children ?? []) {
		const found = find(child, id);
		if (found) return found;
	}
	return null;
};

const pageOf = (id) => file.document.children.find((page) => find(page, id));

const roots = ROOT_ID ? [pageOf(ROOT_ID)].filter(Boolean) : file.document.children;
if (!roots.length) throw new Error(`node ${ROOT_ID} is not in the document`);

const screens = [];
const index = [];
const imageRefs = new Set();
const containers = new Set(['CANVAS', 'SECTION', 'GROUP']);

const collectScreens = (node, page) => {
	for (const child of node.children ?? []) {
		if (containers.has(child.type)) collectScreens(child, page);
		else if (child.absoluteBoundingBox && child.children?.length) screens.push({ node: child, page: page.name });
	}
};

for (const page of roots) collectScreens(page, page);

const hasText = (node) => node.type === 'TEXT' || (node.children ?? []).some(hasText);
const hasImage = (node) => (node.fills ?? []).some((fill) => fill.type === 'IMAGE') || (node.children ?? []).some(hasImage);

const describe = (node, screen, path) => {
	const box = node.absoluteBoundingBox;
	const origin = screen.absoluteBoundingBox;
	const entry = {
		id: node.id,
		name: node.name,
		type: node.type,
		screen: screen.name,
		screenId: screen.id,
		path,
		visible: node.visible !== false,
		x: box ? +(box.x - origin.x).toFixed(2) : null,
		y: box ? +(box.y - origin.y).toFixed(2) : null,
		width: box ? +box.width.toFixed(2) : null,
		height: box ? +box.height.toFixed(2) : null,
		rotation: node.rotation ? +((node.rotation * 180) / Math.PI).toFixed(2) : 0,
		opacity: node.opacity ?? 1,
		blendMode: node.blendMode,
		componentId: node.componentId,
		fills: (node.fills ?? []).map((fill) => ({
			type: fill.type,
			visible: fill.visible !== false,
			color: fill.color,
			opacity: fill.opacity,
			imageRef: fill.imageRef,
			scaleMode: fill.scaleMode,
			gradientStops: fill.gradientStops,
		})),
		strokes: node.strokes?.length ? node.strokes : undefined,
		strokeWeight: node.strokes?.length ? node.strokeWeight : undefined,
		effects: node.effects?.length ? node.effects : undefined,
		cornerRadius: node.cornerRadius,
		layout: node.layoutMode
			? {
					mode: node.layoutMode,
					gap: node.itemSpacing,
					padding: [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft],
				}
			: undefined,
		withText: hasText(node),
		withImage: hasImage(node),
	};
	if (node.type === 'TEXT') entry.text = { characters: node.characters, style: node.style, overrides: node.styleOverrideTable };
	return entry;
};

const collectRefs = (node) => {
	for (const fill of node.fills ?? []) if (fill.imageRef) imageRefs.add(fill.imageRef);
	for (const child of node.children ?? []) collectRefs(child);
};

const walk = (node, screen, path, depth) => {
	for (const child of node.children ?? []) {
		const childPath = [...path, child.name];
		const entry = describe(child, screen, childPath);
		entry.depth = depth;
		index.push(entry);
		if (depth < LAYER_DEPTH) walk(child, screen, childPath, depth + 1);
	}
};

const screenEntries = screens.map(({ node, page }) => {
	collectRefs(node);
	walk(node, node, [node.name], 1);
	return { page, ...describe(node, node, [node.name]) };
});

const fillFiles = {};
for (const name of await readdir(join(OUT, 'fills'))) {
	fillFiles[name.slice(0, name.lastIndexOf('.'))] = posix(join(OUT, 'fills', name));
}

let stopped = null;

const writeIndex = async () => {
	for (const node of [...screenEntries, ...index]) {
		for (const fill of node.fills) if (fill.imageRef) fill.file = fillFiles[fill.imageRef];
	}
	await writeFile(
		join(OUT, 'index.json'),
		JSON.stringify(
			{
				file: file.name,
				lastModified: file.lastModified,
				root: ROOT_ID || undefined,
				layerScale: LAYER_SCALE,
				complete: !stopped,
				screens: screenEntries,
				layers: index,
			},
			null,
			'\t',
		),
	);
};

const missingRefs = [...imageRefs].filter((ref) => !fillFiles[ref]);
console.log(`image fills: ${imageRefs.size} used, ${missingRefs.length} missing`);
if (missingRefs.length && token) {
	const fills = await api(`files/${FILE_KEY}/images`, { counted: false });
	await inParallel(missingRefs, 4, async (ref) => {
		const url = fills.meta?.images?.[ref];
		if (url) fillFiles[ref] = posix(await download(url, join(OUT, 'fills', ref)));
	});
}
await writeIndex();

const render = async (nodes, { scale, format, folder, batch: size = BATCH }) => {
	const pending = [];
	for (const node of nodes) {
		const target = join(folder(node), `${slug(node.name)}-${idPart(node.id)}.${format}`);
		if (existsSync(target)) node.render = posix(target);
		else pending.push({ node, target });
	}
	console.log(`  ${nodes.length - pending.length} cached, ${pending.length} to render`);
	if (!pending.length || stopped) return;
	if (!token) {
		stopped = 'FIGMA_TOKEN is not set';
		return;
	}
	for (let i = 0; i < pending.length; i += size) {
		const batch = pending.slice(i, i + size);
		const ids = batch.map(({ node }) => node.id).join(',');
		let result;
		try {
			result = await api(
				`images/${FILE_KEY}?ids=${encodeURIComponent(ids)}&format=${format}&scale=${scale}${format === 'svg' ? '&svg_include_id=true' : ''}`,
			);
		} catch (error) {
			if (error instanceof RateLimit || error instanceof OutOfCalls) {
				stopped = error.message;
				return;
			}
			console.log(`  batch failed: ${error.message}`);
			continue;
		}
		await inParallel(batch, 4, async ({ node, target }) => {
			const url = result.images?.[node.id];
			if (!url) return;
			await mkdir(folder(node), { recursive: true });
			node.render = posix(await download(url, target));
		});
		console.log(`  rendered ${Math.min(i + size, pending.length)} / ${pending.length}`);
		await writeIndex();
	}
};

const widest = Math.max(...screenEntries.map((screen) => screen.width));
const screenScale = Math.min(2, Math.max(0.5, Math.round((SCREEN_WIDTH / widest) * 2) / 2));
console.log(`screens: ${screenEntries.length}, rendered at ${screenScale}x`);
await render(screenEntries, { scale: screenScale, format: 'png', folder: () => join(OUT, 'screens') });

const seen = new Set();
const unique = (node) => {
	const key = node.componentId ? `${node.componentId}-${node.width}x${node.height}` : `${node.name}-${node.width}x${node.height}`;
	if (seen.has(key)) return false;
	seen.add(key);
	return true;
};

const layerFolder = (node) => join(OUT, 'layers', `${slug(node.screen)}-${idPart(node.screenId)}`);
const candidates = index.filter((node) => node.visible && node.width >= 4 && node.height >= 4 && node.type !== 'TEXT' && node.depth <= 3);
const vectors = candidates.filter(
	(node) => !node.withText && !node.withImage && !['RECTANGLE', 'ELLIPSE'].includes(node.type) && unique(node),
);
const pictures = candidates.filter((node) => node.depth <= 2 && node.withImage && !node.withText && unique(node));

console.log(`vector layers: ${vectors.length}`);
await render(vectors, { scale: 1, format: 'svg', folder: layerFolder, batch: 120 });

console.log(`picture layers: ${pictures.length}`);
await render(pictures, { scale: LAYER_SCALE, format: 'png', folder: layerFolder, batch: 40 });

await writeIndex();

const rendered = [...vectors, ...pictures].filter((node) => node.render).length;
console.log(
	`done: ${OUT}/index.json, ${screenEntries.filter((screen) => screen.render).length} / ${screenEntries.length} screens, ${rendered} / ${vectors.length + pictures.length} layers, ${calls} render calls`,
);
if (stopped) console.log(`stopped early (${stopped}); run again later to fetch the rest, cached files are kept`);
