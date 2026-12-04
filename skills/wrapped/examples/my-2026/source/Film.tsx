// EXAMPLE SOURCE, for reading only. This is the film code of one finished Wrapped.
// It does not run here (its art and audio are not included) and it is not a template:
// the scenes, timing, colours and character belong to one person. Read it for technique.
// Its './lib' is an earlier version of the starter's helpers, so some names differ.

import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, Easing, random} from 'remotion';
import {C, W, H, P, Stroke, Svg, Defs, ip, sp, wipe, boil, makeCurve} from './lib';
import {Sound} from './Sound';

// Scene starts, in frames at 30 fps.
export const T = {s1: 0, s2: 186, s3: 440, s4: 690, s5: 990, end: 1260};
const easeIn = Easing.in(Easing.cubic);
const easeOut = Easing.out(Easing.cubic);
const lin = (n: number) => n;
const AB = [0, 1, 1, 0, 1, 0, 0, 1]; // A B B A  B A A B  (0 = blue, 1 = yellow)

const Txt: React.FC<{n: string; x: number; y: number; w: number; f: number; a: number; b: number}> = ({n, x, y, w, f, a, b}) =>
	f < a ? null : <P n={n} x={x} y={y} w={w} f={f} clip={wipe(ip(f, a, b, 0, 1, lin), 'r', n)} jit={1} />;

/* ---------- 1. A year of rabbit holes ---------- */
const S1: React.FC<{f: number}> = ({f}) => {
	if (f >= T.s2 + 4) return null;
	const HX = 330, HY = 1540;
	const up = -ip(f, 160, 188, 0, 1100, easeIn);
	const fly = (start: number, tx: number, ty: number) => {
		const s = sp(f, start, {damping: 13, stiffness: 85});
		return {x: HX + (tx - HX) * s, y: HY - 60 + (ty - (HY - 60)) * s - Math.sin(Math.PI * Math.min(1, s)) * 140, s: Math.min(1, s * 1.3)};
	};
	const sw = fly(34, 290, 930), co = fly(44, 800, 860), ro = fly(54, 760, 1230), le = fly(64, 915, 1500);
	const diveY = ip(f, 4, 28, -330, 1480, Easing.in(Easing.quad));
	const r = ip(f, 160, 188, 100, 2400, easeIn);
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${up}px)`}}>
				<Txt n="t_my2026" x={540} y={210} w={600} f={f} a={20} b={40} />
				<Txt n="t_rabbit" x={540} y={445} w={940} f={f} a={36} b={62} />
				{f >= 34 && <P n="swatches" x={sw.x} y={sw.y} w={400} s={sw.s} rot={-8 - (1 - sw.s) * 80} f={f} />}
				{AB.map((c, i) => {
					const t = i / 7;
					const bx = (1 - t) * (1 - t) * 430 + 2 * (1 - t) * t * 380 + t * t * 640;
					const by = (1 - t) * (1 - t) * 1400 + 2 * (1 - t) * t * 1010 + t * t * 720;
					return <P key={i} n={c ? 'disc_yellow' : 'disc_blue'} x={bx} y={by} w={62} s={sp(f, 40 + i * 4)} f={f} />;
				})}
				{f >= 44 && <P n="controller" x={co.x} y={co.y} w={330} s={co.s} rot={12 + (1 - co.s) * 90} f={f} />}
				{f >= 54 && <P n="robot" x={ro.x} y={ro.y} w={230} s={ro.s} rot={-6 + Math.sin(f / 9) * 3} f={f} />}
				{f >= 64 && <P n="leaf" x={le.x} y={le.y} w={200} s={le.s} rot={8 + Math.sin(f / 11) * 5} f={f} />}
			</div>
			<P n="hole" x={HX} y={HY} w={640} f={f} clip={wipe(ip(f, -6, 8, 0, 1, lin), 'r', 'hole')} />
			<div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${H - (HY + 90)}px 0)`}}>
				<P n="dive" x={HX} y={diveY} w={400} f={f} rot={f >= 28 ? Math.sin((f - 28) / 5) * 4 : 0} origin="50% 100%" />
			</div>
			{/* the front lip of the hole, so he goes in behind it */}
			{f >= 8 && <P n="hole" x={HX} y={HY} w={640} f={f} clip="inset(52% 0 0 0)" />}
			{f >= 160 && <div style={{position: 'absolute', left: HX - r, top: HY - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: C.blue}} />}
		</AbsoluteFill>
	);
};

/* ---------- 2. An unconventional education ---------- */
const S2: React.FC<{f: number}> = ({f}) => {
	const lf = f - T.s2;
	if (lf < 0 || lf > 330) return null;
	const out = -ip(lf, 262, 292, 0, 2400, easeIn);
	const bw = ip(lf, 0, 28, 545, 30, easeOut) * (1 - ip(lf, 262, 290));
	const fy = ip(lf, 4, 40, -320, 570, easeOut) + ip(lf, 40, 262, 0, 70, lin) + Math.sin(lf / 16) * 16;
	const hg = ip(lf, 222, 250); // hourglass goes into the box
	return (
		<AbsoluteFill>
			<Svg>
				{Array.from({length: 12}).map((_, i) => {
					const x = i % 2 ? 62 + random(`sx${i}`) * 36 : W - 98 + random(`sx${i}`) * 36;
					const len = 110 + random(`sl${i}`) * 170;
					const y = H + 300 - ((lf * 30 + random(`sy${i}`) * 2700) % 2700);
					return <rect key={i} x={x} y={y} width={9} height={len} rx={5} fill={[C.blue, C.blue, C.green, C.yellow][i % 4]} opacity={ip(lf, 14, 30) * (1 - ip(lf, 262, 285))} />;
				})}
				<rect x={-60} y={-60} width={bw + 60} height={H + 120} fill={C.blue} filter="url(#rough)" />
				<rect x={W - bw} y={-60} width={bw + 60} height={H + 120} fill={C.blue} filter="url(#rough)" />
			</Svg>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${out}px)`}}>
				<Txt n="t_things" x={540} y={170} w={800} f={lf} a={30} b={52} />
				<Txt n="t_understand" x={540} y={320} w={840} f={lf} a={46} b={70} />
				{AB.map((c, i) => (
					<P key={i} n={c ? 'disc_yellow' : 'disc_blue'} x={162 + i * 108} y={500 + Math.sin(lf / 9 + i * 0.8) * 5} w={92} sx={sp(lf, 64 + i * 7, {damping: 9})} f={lf} />
				))}
				{lf >= 4 && <P n="float" x={540} y={fy + 250} w={430} rot={Math.sin(lf / 13) * 7} f={lf} />}
				{/* electron spin: one beam goes in, two come out */}
				<P n="magnet" x={200} y={1290} w={230} rot={90} s={sp(lf, 122)} f={lf} />
				<Svg>
					<Stroke d="M 150 1290 L 470 1290" color={C.yellow} w={14} p1={ip(lf, 138, 156, 0, 1, lin)} />
					<Stroke d="M 470 1290 Q 600 1280 760 1190" color={C.yellow} w={14} p1={ip(lf, 156, 174, 0, 1, lin)} />
					<Stroke d="M 470 1290 Q 600 1300 760 1390" color={C.yellow} w={14} p1={ip(lf, 156, 174, 0, 1, lin)} />
					<Stroke d="M 800 1130 L 800 1450" color={C.ink} w={10} p1={ip(lf, 130, 142)} />
				</Svg>
				<P n="disc_blue" x={800} y={1190} w={54} s={sp(lf, 174)} f={lf} />
				<P n="disc_blue" x={800} y={1390} w={54} s={sp(lf, 177)} f={lf} />
				{/* time fits in less space */}
				<P n="hourglass" x={870} y={1560 + hg * 150} w={170} s={sp(lf, 192) * (1 - hg * 0.62)} rot={hg * 180} f={lf} />
				<P n="box" x={870} y={1740} w={230} s={sp(lf, 200)} f={lf} clip="inset(34% 0 0 0)" />
			</div>
			{lf >= 226 && (
				<P n="pond" x={330} y={1650} w={520} f={lf} rot={Math.sin(lf / 20) * 2} o={1 - ip(lf, 296, 312)}
					clip={`circle(${ip(lf, 226, 262, 0, 75, easeOut)}% at 50% 50%)`} />
			)}
		</AbsoluteFill>
	);
};

/* ---------- 3. The finer details ---------- */
const S3: React.FC<{f: number}> = ({f}) => {
	const lf = f - T.s3;
	if (lf < 30 || lf > 300) return null;
	const down = ip(lf, 238, 268, 0, 2400, easeIn);
	const k = ip(lf, 124, 138) - ip(lf, 160, 174); // the pour
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${down}px)`}}>
				{lf >= 40 && <P n="coat" x={800} y={1100} w={440} f={lf} clip={wipe(ip(lf, 40, 72, 0, 1, lin), 'd', 'coat')} rot={Math.sin(lf / 22) * 0.8} origin="50% 100%" />}
				<Txt n="t_finer" x={540} y={250} w={900} f={lf} a={54} b={78} />
				<P n="swatches" x={270} y={660} w={380} s={sp(lf, 72)} rot={-70 + 60 * sp(lf, 72, {damping: 14})} f={lf} />
				<Svg><Stroke d="M 40 1258 L 565 1258" color={C.ink} w={12} p1={ip(lf, 84, 98)} /></Svg>
				<P n="cup" x={450} y={1182} w={200} s={sp(lf, 100)} origin="50% 100%" f={lf} />
				<P n="teapot" x={210 + 70 * k} y={1128 - 95 * k} w={330} rot={30 * k} s={sp(lf, 92)} f={lf} />
				<Svg><Stroke d="M 462 1045 Q 470 1100 456 1150" color={C.yellow} w={13} p1={ip(lf, 136, 146, 0, 1, lin)} p0={ip(lf, 156, 164, 0, 1, lin)} /></Svg>
				<P n="book" x={190} y={1490} w={320} rot={-6} s={sp(lf, 108)} f={lf} />
				<P n="shirt" x={430} y={1665} w={290} rot={5} s={sp(lf, 116)} f={lf} />
			</div>
			<Svg>
				{[0, 1, 2].map((i) => (
					<Stroke key={i} d={`M ${410 + i * 40} 1085 q -28 -38 0 -76 t 0 -76 t 0 -76`} color={C.steam} w={10}
						p1={ip(lf, 166 + i * 7, 196 + i * 7)} p0={ip(lf, 224 + i * 4, 250 + i * 4)} />
				))}
				{[0, 1].map((i) => (
					<Stroke key={i} d={`M ${430 + i * 50} 900 C ${300 + i * 60} 760, ${700 + i * 40} 720, ${600 + i * 60} 600 S ${840 + i * 30} 520, ${800 + i * 50} ${470 + i * 30}`}
						color={C.steam} w={16} p1={ip(lf, 222 + i * 6, 262 + i * 6)} p0={ip(lf, 254 + i * 6, 286 + i * 6)} />
				))}
			</Svg>
		</AbsoluteFill>
	);
};

/* ---------- 4. A new chapter ---------- */
const ROAD = makeCurve([
	[[225, 1050], [225, 1175], [480, 1135], [700, 1135]],
	[[700, 1135], [985, 1135], [995, 1335], [720, 1345]],
	[[720, 1345], [520, 1350], [430, 1425], [430, 1565]],
	[[430, 1565], [430, 1765], [560, 1835], [770, 1835]],
]);

const Photo: React.FC<{n: string; x: number; y: number; w: number; rot: number; f: number; start: number}> = ({n, x, y, w, rot, f, start}) => {
	if (f < start) return null;
	const s = sp(f, start, {damping: 12, stiffness: 80});
	const b = boil(f, n, 1);
	return (
		<div style={{position: 'absolute', left: x - w / 2, top: y - (1 - s) * 1000 - w / 2, width: w, height: w, padding: 15, boxSizing: 'border-box', background: '#FBF8EE',
			boxShadow: `0 0 0 5px ${C.ink}`, transform: `rotate(${rot + (1 - s) * 16 + b.dr}deg)`}}>
			<Img src={staticFile(`art/${n}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
			<div style={{position: 'absolute', left: '50%', top: -24, width: 120, height: 42, marginLeft: -60, background: C.yellow, opacity: 0.94, transform: 'rotate(-4deg)'}} />
		</div>
	);
};

const S4: React.FC<{f: number}> = ({f}) => {
	const lf = f - T.s4;
	if (lf < 0) return null;
	const p = ip(lf, 40, 150, 0, 1, Easing.inOut(Easing.quad));
	const pos = ROAD.at(Math.max(0, p - 0.015));
	const ws = sp(lf, 40) * (1 - ip(lf, 150, 164) * 0.5);
	const r = ip(lf, 164, 198, 0, 2500, Easing.in(Easing.quad));
	const pp = ip(lf, 208, 258, 0, 1, lin);
	const rest = ip(lf, 258, 274);
	// At the end of the scene the whole picture becomes a small print on the yearbook page.
	const k = ip(f, T.s5 - 16, T.s5 + 16);
	const sc = 1 - 0.7 * k;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden', zIndex: 5,
			transform: `translate(${(250 - 540) * k}px, ${(440 - 960) * k}px) rotate(${-4 * k}deg) scale(${sc})`,
			boxShadow: k > 0 ? `0 0 0 ${7 / sc}px ${C.ink}` : undefined}}>
			{k > 0 && <Img src={staticFile('art/paper.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H}} />}
			<P n="clouds" x={850 + lf * 0.25} y={455} w={290} o={ip(lf, 6, 30)} f={lf} jit={0.8} />
			<P n="building" x={230} y={800} w={330} s={sp(lf, 14)} origin="50% 100%" f={lf} />
			<Svg><Stroke d={ROAD.d} color={C.blue} w={42} p1={p} /></Svg>
			<Photo n="photo1" x={800} y={850} w={400} rot={5} f={lf} start={62} />
			<Photo n="photo3" x={215} y={1530} w={330} rot={-6} f={lf} start={98} />
			<P n="shed" x={850} y={1625} w={400} s={sp(lf, 108)} origin="50% 100%" f={lf} />
			{lf >= 40 && lf < 168 && (
				<P n="walk" x={pos.x} y={pos.y - 132 - Math.abs(Math.sin(lf / 3.2)) * 8} w={180} s={ws} sx={pos.dx < -0.01 ? -1 : 1} o={1 - ip(lf, 156, 166)}
					rot={Math.sin(lf / 3.2) * 2.5} f={lf} jit={0.6} />
			)}
			{lf >= 164 && (
				<div style={{position: 'absolute', inset: 0, clipPath: `circle(${r}px at 800px 1760px)`}}>
					<Img src={staticFile('art/paper.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
					<P n="library" x={500} y={1425} w={900} f={lf} clip={wipe(ip(lf, 176, 210, 0, 1, lin), 'r', 'lib')} jit={1} />
					{lf >= 206 && <P n="pinboard" x={650} y={705} w={610} f={lf} clip={wipe(pp, 'r', 'pin')} rot={-1.5} />}
					<P n="walk" x={165} y={800} w={235} s={sp(lf, 190)} origin="50% 100%" f={lf} />
					{lf >= 204 && (
						<P n="pencil" x={350 + pp * 600 + rest * (-10)} y={705 + Math.sin(lf / 2.1) * 34 * (1 - rest) + rest * 290} w={190}
							rot={-8 + Math.sin(lf / 2.1) * 7 * (1 - rest) + rest * 30} s={sp(lf, 204)} f={lf} />
					)}
				</div>
			)}
			<Txt n="t_left" x={540} y={150} w={900} f={lf} a={44} b={70} />
			<Txt n="t_own" x={540} y={290} w={900} f={lf} a={64} b={92} />
		</div>
	);
};

/* ---------- 5. Still curious ---------- */
const SHELF = [['hourglass', 119, 135], ['kabuto', 304, 195], ['teapot', 529, 215], ['board', 749, 185], ['plant', 944, 165]] as const;
const HEIGHT: Record<string, number> = {hourglass: 317 / 254, kabuto: 375 / 392, teapot: 301 / 450, board: 315 / 385, plant: 445 / 350};

const S5: React.FC<{f: number}> = ({f}) => {
	const lf = f - T.s5;
	if (lf < 0) return null;
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: C.yellow, mixBlendMode: 'multiply', opacity: ip(lf, 0, 24, 0, 0.2) * (1 - ip(lf, 50, 150))}} />
			<P n="window" x={745} y={450} w={430} s={sp(lf, 20)} f={lf} />
			<Svg><Stroke d="M 40 1014 L 1040 1014" color={C.ink} w={12} p1={ip(lf, 30, 46)} /></Svg>
			{SHELF.map(([n, x, w], i) => (
				<P key={n} n={n} x={x} y={1006 - (w * HEIGHT[n]) / 2} w={w} s={sp(lf, 46 + i * 6)} origin="50% 100%" f={lf} />
			))}
			{lf >= 36 && <P n="sit" x={ip(lf, 36, 64, -300, 400, easeOut)} y={1345} w={440} f={lf} />}
			<Svg>
				{[0, 1].map((i) => (
					<Stroke key={i} d={`M ${520 + i * 34} 1170 q -22 -30 0 -60 t 0 -60`} color={C.steam} w={9}
						p1={ip((lf - 70) % 70, 0 + i * 8, 34 + i * 8) * (lf >= 70 ? 1 : 0)} p0={ip((lf - 70) % 70, 36 + i * 8, 66)} />
				))}
			</Svg>
			<Txt n="t_2026" x={830} y={1345} w={290} f={lf} a={104} b={122} />
			<Txt n="t_still" x={540} y={1700} w={800} f={lf} a={82} b={112} />
			{lf >= 126 && (
				<div style={{position: 'absolute', left: 770, top: 1440, fontFamily: '"Bradley Hand", "Noteworthy", cursive', fontWeight: 700, fontSize: 84, color: C.ink,
					transform: `rotate(-7deg) scale(${sp(lf, 126)})`}}>
					{'hi :)'.slice(0, Math.max(1, Math.floor((lf - 126) / 3)))}
				</div>
			)}
			<P n="hole" x={945} y={1885} w={330} s={sp(lf, 152, {damping: 9})} f={lf} />
		</AbsoluteFill>
	);
};

export const Film: React.FC = () => {
	const f = useCurrentFrame();
	const k = ip(f, T.s5 - 18, T.s5 + 14);
	// The ribbon that carries the pond's colour to the coat.
	const ribbon = 'M 330 1640 C 40 1380, 520 1330, 560 1130 S 990 900, 800 650';
	return (
		<AbsoluteFill style={{background: C.blue}}>
			<Defs f={f} />
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden', transform: `scale(${1 - 0.09 * k}) rotate(${-1.2 * k}deg)`,
				boxShadow: k > 0 ? `14px 16px 0 ${C.ink}` : undefined}}>
				<Img src={staticFile('art/paper.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
				<S1 f={f} />
				<S2 f={f} />
				<Svg z={2}><Stroke d={ribbon} color={C.blue} w={56} p1={ip(f, T.s3 - 6, T.s3 + 44)} p0={ip(f, T.s3 + 50, T.s3 + 80)} /></Svg>
				<S3 f={f} />
				<S4 f={f} />
				<S5 f={f} />
			</div>
			<Sound />
		</AbsoluteFill>
	);
};
