import React from 'react';
import {Img, staticFile, interpolate, spring, Easing, random} from 'remotion';
import layers from './layers.json';
import {theme} from './theme';

// Motion helpers. They carry no look of their own: colours, font and size come from theme.ts.
export const FPS = theme.fps;
export const W = theme.width;
export const H = theme.height;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Value that goes from `from` to `to` between frames a and b, eased, and stays there.
export const ip = (f: number, a: number, b: number, from = 0, to = 1, easing: (n: number) => number = Easing.inOut(Easing.cubic)) =>
	interpolate(f, [a, b], [from, to], {...clamp, easing});

// Spring from 0 to 1 that starts at frame `start`, with a small overshoot. Good for things that arrive.
export const sp = (f: number, start: number, cfg: Record<string, number> = {}) =>
	f < start ? 0 : spring({frame: f - start, fps: FPS, config: {damping: 11, stiffness: 150, mass: 0.7, ...cfg}});

// Stepped jitter, so hand-made art "boils" like a film shot on threes or fours.
export const boil = (f: number, seed: string, amt = theme.boil) => {
	if (amt <= 0) return {dx: 0, dy: 0, dr: 0};
	const k = Math.floor(f / theme.boilEvery);
	return {dx: (random(`x${seed}${k}`) - 0.5) * 2 * amt, dy: (random(`y${seed}${k}`) - 0.5) * 2 * amt, dr: (random(`r${seed}${k}`) - 0.5) * amt * 0.45};
};

// Clip-path for a reveal with a ragged leading edge, like a brush pass. p goes 0..1.
// dir is the direction the reveal travels: r(ight), l(eft), d(own), u(p).
export const wipe = (p: number, dir: 'r' | 'l' | 'd' | 'u' = 'r', seed = 'w') => {
	if (p >= 1) return undefined;
	const N = 10;
	const e = p * 135 - 18;
	const pts: string[] = [];
	for (let i = 0; i <= N; i++) {
		const t = (i / N) * 100;
		const j = (random(seed + i) - 0.5) * 16;
		if (dir === 'r') pts.push(`${e + j}% ${t}%`);
		if (dir === 'l') pts.push(`${100 - (e + j)}% ${t}%`);
		if (dir === 'd') pts.push(`${t}% ${e + j}%`);
		if (dir === 'u') pts.push(`${t}% ${100 - (e + j)}%`);
	}
	if (dir === 'r') return `polygon(0% 0%, ${pts.join(', ')}, 0% 100%)`;
	if (dir === 'l') return `polygon(100% 0%, ${pts.join(', ')}, 100% 100%)`;
	if (dir === 'd') return `polygon(0% 0%, ${pts.join(', ')}, 100% 0%)`;
	return `polygon(0% 100%, ${pts.join(', ')}, 100% 100%)`;
};

// Clip-path for a circular reveal centred on a point of the frame, radius in pixels.
export const circle = (x: number, y: number, r: number) => `circle(${Math.max(0, r)}px at ${x}px ${y}px)`;

type LayerProps = {
	n: string; x: number; y: number; w: number; f: number;
	rot?: number; s?: number; sx?: number; o?: number; origin?: string; clip?: string; jit?: number; z?: number; ext?: string;
};
// One cut-out image from public/art. x, y are the centre of the piece on the frame, w its width in pixels.
// Its height comes from layers.json, which scripts/cut_layers.py writes.
export const Layer: React.FC<LayerProps> = ({n, x, y, w, f, rot = 0, s = 1, sx = 1, o = 1, origin = '50% 50%', clip, jit, z, ext = 'png'}) => {
	if (o <= 0 || s <= 0) return null;
	const [aw, ah] = (layers as Record<string, number[]>)[n] ?? [1, 1];
	const h = (w * ah) / aw;
	const b = boil(f, n + Math.round(x), jit);
	return (
		<Img
			src={staticFile(`art/${n}.${ext}`)}
			style={{
				position: 'absolute', left: x - w / 2 + b.dx, top: y - h / 2 + b.dy, width: w, height: h, opacity: o, zIndex: z,
				transformOrigin: origin, transform: `rotate(${rot + b.dr}deg) scale(${s * sx}, ${s})`, clipPath: clip,
			}}
		/>
	);
};

// A complete scene picture that fills the frame. file is a name in public/art, with its extension.
// s, dx, dy let a plate drift a little behind an action; they are not a substitute for one.
export const Plate: React.FC<{file: string; o?: number; clip?: string; s?: number; dx?: number; dy?: number; z?: number}> = ({file, o = 1, clip, s = 1, dx = 0, dy = 0, z}) =>
	o <= 0 ? null : (
		<Img src={staticFile(`art/${file}`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover', opacity: o, clipPath: clip, zIndex: z, transform: `translate(${dx}px, ${dy}px) scale(${s})`}} />
	);

// A line of words in the theme font, revealed by a brush wipe between frames a and b.
// x, y are the centre. Use "\n" for a line break.
export const Words: React.FC<{children: string; x: number; y: number; size: number; f: number; a: number; b: number; color?: string; width?: number; weight?: number; font?: string}> = ({children, x, y, size, f, a, b, color = theme.colors.ink, width = W * 0.86, weight = 700, font = theme.font}) =>
	f < a ? null : (
		<div style={{position: 'absolute', left: x - width / 2, top: y, width, transform: 'translateY(-50%)', textAlign: 'center', whiteSpace: 'pre-line', fontFamily: font, fontSize: size, fontWeight: weight, lineHeight: 1.15, color, clipPath: wipe(ip(f, a, b, 0, 1, (n) => n), 'r', children)}}>
			{children}
		</div>
	);

// A line that draws itself. d is an SVG path in frame pixels. p0..p1 is the visible part, 0..1.
// Raise p1 over time to draw it; raise p0 afterwards to make it leave from its start.
export const Stroke: React.FC<{d: string; color: string; w: number; p1: number; p0?: number; o?: number}> = ({d, color, w, p1, p0 = 0, o = 1}) => {
	if (p1 - p0 <= 0.002) return null;
	return (
		<path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
			strokeDasharray={`${p1 - p0} 2`} strokeDashoffset={-p0} opacity={o} filter={theme.rough > 0 ? 'url(#rough)' : undefined} />
	);
};

// Full-frame SVG to hold Stroke elements.
export const Svg: React.FC<{children: React.ReactNode; z?: number}> = ({children, z}) => (
	<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: z}}>{children}</svg>
);

// Put <Defs f={frame} /> once in the film. It defines the filter that roughens Stroke lines.
// The filter area is in frame pixels on purpose: with the default units, straight
// horizontal and vertical lines have an empty bounding box and do not render.
export const Defs: React.FC<{f: number}> = ({f}) => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<defs>
			<filter id="rough" filterUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
				<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={3 + (Math.floor(f / theme.boilEvery) % 3)} result="n" />
				<feDisplacementMap in="SourceGraphic" in2="n" scale={theme.rough} xChannelSelector="R" yChannelSelector="G" />
			</filter>
		</defs>
	</svg>
);

// A route made of cubic Bezier segments, sampled by distance, to move something along it at an even speed.
// segs: [[start, control1, control2, end], ...]. Returns the SVG path d and at(u) for u in 0..1.
type Pt = [number, number];
export const makeCurve = (segs: Pt[][]) => {
	const pts: Pt[] = [];
	segs.forEach((s, si) => {
		for (let i = si === 0 ? 0 : 1; i <= 48; i++) {
			const t = i / 48, u = 1 - t;
			pts.push([
				u * u * u * s[0][0] + 3 * u * u * t * s[1][0] + 3 * u * t * t * s[2][0] + t * t * t * s[3][0],
				u * u * u * s[0][1] + 3 * u * u * t * s[1][1] + 3 * u * t * t * s[2][1] + t * t * t * s[3][1],
			]);
		}
	});
	const len = [0];
	for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
	const total = len[len.length - 1];
	const d = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
	const at = (u: number) => {
		const target = Math.max(0, Math.min(1, u)) * total;
		let i = 1;
		while (i < len.length - 1 && len[i] < target) i++;
		const k = (target - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1]);
		return {x: pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, y: pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k, dx: pts[i][0] - pts[i - 1][0]};
	};
	return {d, at};
};
