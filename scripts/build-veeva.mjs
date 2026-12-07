import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';
import { build } from 'vite';
import { keyMessage, slides } from '../src/constants/slides.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist-veeva');
const shared = join(out, 'shared');
const thumbs = join(root, 'veeva-thumbs');
const zips = join(out, 'zip');
const sharedName = 'loremex_shared';

const zip = (target, files) => {
	const locals = [];
	const entries = [];
	let offset = 0;
	for (const { name, data } of files) {
		const packed = deflateRawSync(data, { level: 9 });
		const nameBytes = Buffer.from(name);
		const header = Buffer.alloc(30);
		header.writeUInt32LE(0x04034b50, 0);
		header.writeUInt16LE(20, 4);
		header.writeUInt16LE(0x0800, 6);
		header.writeUInt16LE(8, 8);
		header.writeUInt16LE(0, 10);
		header.writeUInt16LE(0x5d81, 12);
		header.writeUInt32LE(crc32(data), 14);
		header.writeUInt32LE(packed.length, 18);
		header.writeUInt32LE(data.length, 22);
		header.writeUInt16LE(nameBytes.length, 26);
		const entry = Buffer.alloc(46);
		entry.writeUInt32LE(0x02014b50, 0);
		entry.writeUInt16LE(20, 4);
		entry.writeUInt16LE(20, 6);
		header.copy(entry, 8, 6, 30);
		entry.writeUInt32LE(offset, 42);
		locals.push(header, nameBytes, packed);
		entries.push(entry, nameBytes);
		offset += header.length + nameBytes.length + packed.length;
	}
	const directory = Buffer.concat(entries);
	const end = Buffer.alloc(22);
	end.writeUInt32LE(0x06054b50, 0);
	end.writeUInt16LE(files.length, 8);
	end.writeUInt16LE(files.length, 10);
	end.writeUInt32LE(directory.length, 12);
	end.writeUInt32LE(offset, 16);
	writeFileSync(target, Buffer.concat([...locals, directory, end]));
};

const folderFiles = (folder) => readdirSync(folder).map((name) => ({ name, data: readFileSync(join(folder, name)) }));

const thumb = (id) => {
	const file = join(thumbs, `${id}.png`);
	if (!existsSync(file)) throw new Error(`no thumbnail veeva-thumbs/${id}.png`);
	return file;
};

rmSync(out, { recursive: true, force: true });

await build({
	root,
	logLevel: 'warn',
	build: {
		outDir: shared,
		emptyOutDir: true,
		assetsDir: '',
		modulePreload: false,
		cssCodeSplit: false,
		rolldownOptions: { output: { format: 'iife', entryFileNames: 'app-[hash].js' } },
	},
	experimental: {
		renderBuiltUrl: (filename, { hostType }) => (hostType === 'css' ? { relative: true } : `./shared/${filename}`),
	},
});

const page = readFileSync(join(shared, 'index.html'), 'utf8')
	.replace(/<script type="module" crossorigin/g, '<script defer')
	.replace(/ crossorigin/g, '')
	.replace('href="./favicon.svg"', 'href="./shared/favicon.svg"');
if (page.includes('type="module"')) throw new Error('module script left in index.html');

writeFileSync(
	join(shared, 'index.html'),
	'<!DOCTYPE html>\n<html lang="en">\n\t<head>\n\t\t<meta charset="utf-8" />\n\t\t<title>Loremex shared resource</title>\n\t</head>\n\t<body></body>\n</html>\n',
);
copyFileSync(thumb(slides[0].id), join(shared, 'thumb.png'));

mkdirSync(zips, { recursive: true });
for (const slide of slides) {
	const name = keyMessage(slide);
	const folder = join(out, name);
	mkdirSync(folder, { recursive: true });
	writeFileSync(join(folder, 'index.html'), page.replace('</head>', `\t<meta name="clm-slide" content="${slide.id}" />\n\t</head>`));
	copyFileSync(thumb(slide.id), join(folder, 'thumb.png'));
	zip(join(zips, `${name}.zip`), folderFiles(folder));
	console.log(`${name}.zip`);
}
zip(join(zips, `${sharedName}.zip`), folderFiles(shared));
console.log(`${sharedName}.zip`);
