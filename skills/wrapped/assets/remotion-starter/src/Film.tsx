import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing} from 'remotion';
import {W, H, Stroke, Svg, Defs, Words, ip, sp, circle, boil} from './lib';
import {theme} from './theme';
import {Sound} from './Sound';

// DEMO. Two short scenes drawn in code, so the project renders before any art exists.
// It shows the pattern, not a design: replace both scenes with this person's storyboard.
//
// The pattern:
//   - T holds the start frame of every scene. Change the timing here, in one place.
//   - Each scene is a component that takes the global frame f and returns null outside its time.
//   - A scene overlaps the next one by a few frames so the transition can use both.
//   - A transition is built from the content: here a dot grows until its colour is the next scene's ground.

export const T = {s1: 0, s2: 96, end: 192};
const C = theme.colors;
const DOT = {x: 760, y: 1180};

const S1: React.FC<{f: number}> = ({f}) => {
	if (f >= T.s2 + 6) return null;
	const b = boil(f, 'dot');
	const r = 46 * Math.max(0.6, sp(f, 0)) + ip(f, 70, 98, 0, 2400, Easing.in(Easing.cubic));
	return (
		<AbsoluteFill style={{background: C.paper}}>
			<Svg>
				<Stroke d={`M 120 1240 C 320 1120, 460 1320, ${DOT.x} ${DOT.y}`} color={C.ink} w={14} p1={ip(f, 6, 40)} />
			</Svg>
			<Words x={W / 2} y={560} size={120} f={f} a={14} b={40}>{'A year,'}</Words>
			<div style={{position: 'absolute', left: DOT.x - r + b.dx, top: DOT.y - r + b.dy, width: r * 2, height: r * 2, borderRadius: '50%', background: C.a}} />
		</AbsoluteFill>
	);
};

const S2: React.FC<{f: number}> = ({f}) => {
	if (f < T.s2 - 2) return null;
	const lf = f - T.s2;
	const rise = sp(f, T.s2 + 30, {damping: 14});
	return (
		<AbsoluteFill style={{background: C.a, clipPath: circle(DOT.x, DOT.y, ip(f, T.s2 - 2, T.s2 + 4, 0, 2400))}}>
			<Words x={W / 2} y={560} size={104} f={f} a={T.s2 + 8} b={T.s2 + 36} color={C.paper}>{'in a few\npictures.'}</Words>
			<Svg>
				<Stroke d={`M 140 1500 L ${W - 140} 1500`} color={C.b} w={12} p1={ip(lf, 20, 52)} />
			</Svg>
			<div style={{position: 'absolute', left: W / 2 - 60, top: 1500 - 120 - 260 * rise, width: 120, height: 120, borderRadius: '50%', background: C.b, opacity: Math.min(1, rise * 2)}} />
		</AbsoluteFill>
	);
};

export const Film: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: C.paper, width: W, height: H}}>
			<Defs f={f} />
			<S1 f={f} />
			<S2 f={f} />
			<Sound />
		</AbsoluteFill>
	);
};
