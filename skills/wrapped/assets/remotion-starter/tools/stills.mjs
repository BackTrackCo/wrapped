// Render chosen frames as PNG with one bundle. Fast, and the way to check layout.
//   node tools/stills.mjs <outDir> <scale> <frame> [frame ...]
//   node tools/stills.mjs out/test 0.5 0 45 90      half-size test frames
//   node tools/stills.mjs out/cards 1 150 430 660   full-size cards
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [outDir, scale, ...frames] = process.argv.slice(2);
if (!outDir || !scale || frames.length === 0) {
	console.error('usage: node tools/stills.mjs <outDir> <scale> <frame> [frame ...]');
	process.exit(1);
}
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome');
try {
	const composition = await selectComposition({serveUrl, id: process.env.COMP ?? 'Film', puppeteerInstance: browser});
	for (const fr of frames) {
		const output = path.resolve(outDir, `f${String(fr).padStart(4, '0')}.png`);
		await renderStill({composition, serveUrl, frame: Number(fr), scale: Number(scale), output, puppeteerInstance: browser, imageFormat: 'png'});
	}
	console.log('ok', frames.length, 'frames in', outDir);
} finally {
	await browser.close({silent: true});
}
